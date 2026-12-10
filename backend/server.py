import os
import time
import logging
from pathlib import Path
from collections import defaultdict, deque
from datetime import datetime, timezone
from typing import Annotated, List, Literal, Optional

from dotenv import load_dotenv
from fastapi import FastAPI, APIRouter, HTTPException, Request
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pymongo import DESCENDING, IndexModel
from bson import ObjectId
from pydantic import BaseModel, BeforeValidator, ConfigDict, Field

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

client = AsyncIOMotorClient(os.environ['MONGO_URL'])
db = client[os.environ['DB_NAME']]
logger = logging.getLogger(__name__)

PyObjectId = Annotated[str, BeforeValidator(lambda v: str(v) if isinstance(v, ObjectId) else v)]

SERVICES = {"Income Tax", "GST", "Company Registration", "Startup Compliance",
            "Accounting and Bookkeeping", "Virtual CFO", "Audit and Notices", "Not sure"}
Role = Literal["Founder or startup", "Business owner", "Professional or freelancer", "International bookkeeping client"]
Timeline = Literal["Urgent (this week)", "This month", "Planning ahead"]
PRIORITY_ROLES = {"Founder or startup", "Business owner"}


class BaseDocument(BaseModel):
    model_config = ConfigDict(populate_by_name=True)
    id: Optional[PyObjectId] = Field(default=None, alias="_id")

    def to_mongo(self) -> dict:
        return self.model_dump(by_alias=True, exclude={"id"})

    @classmethod
    def from_mongo(cls, doc: dict):
        return cls.model_validate(doc)


class LeadIn(BaseModel):
    full_name: str = Field(min_length=2, max_length=120)
    email: str = Field(pattern=r"^[^@\s]+@[^@\s]+\.[^@\s]+$", max_length=200)
    phone: str = Field(pattern=r"^[0-9+()\-\s]{7,20}$")
    role: Optional[Role] = None
    services: List[str] = []
    city: str = Field(default="", max_length=80)
    description: str = Field(default="", max_length=2000)
    timeline: Optional[Timeline] = None
    consent: bool
    website: str = ""  # honeypot


class Lead(BaseDocument):
    full_name: str
    email: str
    phone: str
    role: Optional[str] = None
    services: List[str] = []
    city: str = ""
    description: str = ""
    timeline: Optional[str] = None
    priority: bool = False
    status: str = "new"
    source: str = "homepage"
    created_at: str


app = FastAPI()
api = APIRouter(prefix="/api")
_hits: dict[str, deque] = defaultdict(deque)
RATE_LIMIT, RATE_WINDOW = 5, 600


def _rate_limited(ip: str) -> bool:
    now = time.time()
    q = _hits[ip]
    while q and now - q[0] > RATE_WINDOW:
        q.popleft()
    if len(q) >= RATE_LIMIT:
        return True
    q.append(now)
    return False


@api.get("/")
async def root():
    return {"message": "BizVision consultX API"}


@api.post("/leads")
async def create_lead(payload: LeadIn, request: Request):
    if payload.website:
        return {"ok": True}
    if not payload.consent:
        raise HTTPException(400, "Consent is required")
    ip = (request.headers.get("x-forwarded-for") or request.client.host).split(",")[0].strip()
    if _rate_limited(ip):
        raise HTTPException(429, "Too many requests. Please call or WhatsApp us instead.")
    services = [s for s in payload.services if s in SERVICES]
    lead = Lead(**payload.model_dump(exclude={"website", "consent", "services"}), services=services,
                priority=payload.role in PRIORITY_ROLES, created_at=datetime.now(timezone.utc).isoformat())
    res = await db.leads.insert_one(lead.to_mongo())
    return {"ok": True, "id": str(res.inserted_id), "priority": lead.priority}


app.include_router(api)
app.add_middleware(CORSMiddleware, allow_credentials=True,
                   allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
                   allow_methods=["*"], allow_headers=["*"])


@app.on_event("startup")
async def startup():
    try:
        await db.leads.create_indexes([IndexModel([("created_at", DESCENDING)], name="created_desc"),
                                       IndexModel([("priority", DESCENDING), ("created_at", DESCENDING)], name="priority_created")])
    except Exception as exc:
        logger.error("ensure_indexes(leads): %s", exc)


@app.on_event("shutdown")
async def shutdown():
    client.close()
