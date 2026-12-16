import * as Dialog from "@radix-ui/react-dialog";
import { Link } from "@tanstack/react-router";
import { Info, X } from "lucide-react";
import { useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

export function IconButton({
  label,
  children,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { label: string; children: ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          className={`icon-button ${className}`}
          aria-label={label}
          {...props}
        >
          {children}
        </button>
      </TooltipTrigger>
      <TooltipContent className="z-[100]">{label}</TooltipContent>
    </Tooltip>
  );
}

export function Modal({
  open,
  onOpenChange,
  title,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  children: ReactNode;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="modal-overlay" />
        <Dialog.Content className="modal-content" aria-describedby={undefined}>
          <div className="modal-heading">
            <Dialog.Title>{title}</Dialog.Title>
            <Tooltip>
              <TooltipTrigger asChild>
                <Dialog.Close className="icon-button" aria-label="Close dialog">
                  <X size={20} />
                </Dialog.Close>
              </TooltipTrigger>
              <TooltipContent className="z-[100]">Close dialog</TooltipContent>
            </Tooltip>
          </div>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function SelfHeader() {
  const [about, setAbout] = useState(false);
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <header className="site-header page-width">
        <Link to="/" className="wordmark" aria-label="Self. home">
          self<span>.</span>
        </Link>
        <nav aria-label="Main navigation">
          <IconButton label="About Self." onClick={() => setAbout(true)}>
            <Info size={19} />
          </IconButton>
        </nav>
      </header>
      <Modal open={about} onOpenChange={setAbout} title="About Self.">
        <p>Illustrative Vedic-inspired reflections. No chart calculation, placements or predictions.</p>
        <p>Your feedback shapes extra cards and your portrait. This is not a validated assessment.</p>
        <p>
          Free and account-free. Details stay on this device; progress is session-only unless you
          choose to save it.
        </p>
        <p>Not medical, financial or professional advice.</p>
      </Modal>
    </>
  );
}

export function SelfFooter() {
  return (
    <footer className="site-footer page-width">
      <Link to="/" className="wordmark" aria-label="Self. home">
        self<span>.</span>
      </Link>
      <span>© {new Date().getFullYear()} Self.</span>
    </footer>
  );
}
