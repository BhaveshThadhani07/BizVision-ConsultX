import * as React from "react";
import { Plus } from "lucide-react";

export const AccordionContext = React.createContext(null);

export const Accordion = ({ children, defaultValue, collapsible, type, className }) => {
  const [open, setOpen] = React.useState(defaultValue ?? null);
  return (
    <AccordionContext.Provider value={{ open, setOpen, collapsible }}>
      <div className={className}>{children}</div>
    </AccordionContext.Provider>
  );
};

export const AccordionItemContext = React.createContext(null);

export const AccordionItem = ({ children, value, className }) => (
  <AccordionItemContext.Provider value={value}>
    <div className={className}>{children}</div>
  </AccordionItemContext.Provider>
);

export const AccordionTrigger = ({ children, className, ...props }) => {
  const itemValue = React.useContext(AccordionItemContext);
  const { open, setOpen, collapsible } = React.useContext(AccordionContext);
  const isOpen = open === itemValue;
  return (
    <button
      type="button"
      className={`flex w-full items-center justify-between ${className ?? ""}`}
      aria-expanded={isOpen}
      onClick={() => setOpen(isOpen && collapsible ? null : itemValue)}
      {...props}
    >
      <span>{children}</span>
      <Plus aria-hidden="true" strokeWidth={1.5} className={`ml-4 h-4 w-4 shrink-0 text-bv-ink3 transition-transform duration-150 ${isOpen ? "rotate-45" : ""}`} />
    </button>
  );
};

export const AccordionContent = ({ children, className }) => {
  const itemValue = React.useContext(AccordionItemContext);
  const { open } = React.useContext(AccordionContext);
  return open === itemValue ? <div className={className}>{children}</div> : null;
};
