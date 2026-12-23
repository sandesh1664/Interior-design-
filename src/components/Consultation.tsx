"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { EnquiryForm } from "./EnquiryForm";

const Ctx = createContext<{ open: (service?: string) => void }>({ open: () => {} });
export const useConsultation = () => useContext(Ctx);

export function ConsultationProvider({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [session, setSession] = useState<{ key: number; service?: string }>({ key: 0 });
  const pathname = usePathname();

  const open = useCallback((service?: string) => {
    // A new service restarts the form; otherwise keep what the visitor already typed.
    if (service) setSession((s) => ({ key: s.key + 1, service }));
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  useEffect(() => ref.current?.close(), [pathname]);

  return (
    <Ctx.Provider value={{ open }}>
      {children}
      <dialog ref={ref} className="drawer" aria-label="Book a consultation" onClick={(e) => e.target === ref.current && ref.current?.close()}>
        <div className="flex h-full flex-col overflow-y-auto bg-cream text-ink">
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-ink/10 bg-cream px-6 py-4 sm:px-12">
            <p className="pill">Private consultation</p>
            <button type="button" onClick={() => ref.current?.close()} className="link" autoFocus>Close</button>
          </div>
          <div className="px-6 py-9 sm:px-12">
            <EnquiryForm key={session.key} initialService={session.service} />
          </div>
        </div>
      </dialog>
    </Ctx.Provider>
  );
}
