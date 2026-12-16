import * as Dialog from "@radix-ui/react-dialog";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, X } from "lucide-react";
import { useState, type ReactNode } from "react";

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
            <Dialog.Close className="icon-button" aria-label="Close dialog">
              <X size={20} />
            </Dialog.Close>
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
          <a href="/#how-it-works" className="nav-how">
            The experience
          </a>
          <button className="plain-button" onClick={() => setAbout(true)}>
            Why Self.?
          </button>
          <Link to="/reading" className="header-cta">
            Meet yourself <ArrowUpRight size={16} />
          </Link>
        </nav>
      </header>
      <Modal open={about} onOpenChange={setAbout} title="A mirror, not a prediction.">
        <p>
          Self. borrows a language of reflection from Vedic astrology (Jyotisha), a diverse
          tradition with many schools of interpretation.
        </p>
        <p>
          Every card is authored illustrative demo content. We do not calculate a chart, assign
          planetary placements, or make predictions from your birth details.
        </p>
        <p>
          Your responses and explicit topic interests rank the extra cards. Your final portrait
          summarises that feedback — it is not a validated personality assessment.
        </p>
        <p>
          Free. No account. No daily notifications. Birth details stay on this device. Progress
          lasts for this browser session unless you choose to remember it on your device.
        </p>
        <p>
          Use what is helpful and leave what isn’t. This is not medical, financial or professional
          advice.
        </p>
      </Modal>
    </>
  );
}
export function SelfFooter() {
  return (
    <footer className="site-footer page-width">
      <Link to="/" className="wordmark">
        self<span>.</span>
      </Link>
      <span>A little cosmic. A lot human.</span>
      <span>Illustrative by design. Always your choice.</span>
      <span>© {new Date().getFullYear()} Self.</span>
    </footer>
  );
}
