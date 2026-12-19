import { useEffect, useState } from "react";

const KEY = "bv-cookie-consent";

export const CookieNotice = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(!localStorage.getItem(KEY)), 1800);
    return () => clearTimeout(t);
  }, []);
  const choose = (v) => { localStorage.setItem(KEY, v); setShow(false); };
  if (!show) return null;
  return (
    <div role="dialog" aria-label="Cookie notice" data-testid="cookie-notice"
      className="fixed bottom-[84px] left-3 right-3 z-50 rounded-2xl border border-bv-line bg-white p-5 shadow-[0_8px_24px_rgba(10,31,68,.08)] sm:left-auto sm:max-w-sm lg:bottom-24 lg:right-6">
      <p className="text-[14px] text-bv-ink">We use essential cookies to run this site. Analytics load only if you allow them. <a href="#cookies" className="font-medium text-bv-blue underline underline-offset-2">Cookie policy</a></p>
      <div className="mt-4 flex gap-2">
        <button className="btn btn-primary btn-sm flex-1" onClick={() => choose("all")} data-testid="cookie-accept">Allow analytics</button>
        <button className="btn btn-secondary btn-sm flex-1" onClick={() => choose("essential")} data-testid="cookie-decline">Essential only</button>
      </div>
    </div>
  );
};
