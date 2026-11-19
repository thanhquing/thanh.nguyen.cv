"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bell, Check, Cpu, HardDrive, Lock, X } from "lucide-react";
import { person } from "@/content/profile";
import type { StoreApp } from "@/content/apps";
import st from "./store.module.css";

// The purchase sheet. Pricing isn't decided yet, so it explains what you'll get and offers a
// launch email. When `app.price` and `app.checkoutUrl` are set, the CTA becomes a real Buy button.
export default function GetSheet({ app, open, onClose }: { app: StoreApp; open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  const notify = `mailto:${person.email}?subject=${encodeURIComponent(`${app.name} for Mac: tell me when it's available`)}&body=${encodeURIComponent(
    `Hi Thanh,\n\nPlease let me know when ${app.name} is available.\n`,
  )}`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div className={st.overlay} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div
            className={st.sheet}
            role="dialog"
            aria-modal="true"
            aria-labelledby="sheet-title"
            initial={{ y: 60, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className={st.sheetClose} onClick={onClose} aria-label="Close">
              <X size={18} />
            </button>
            <div className={st.sheetHead}>
              <img src={app.icon} alt="" width={64} height={64} />
              <div>
                <h2 id="sheet-title">{app.name} for Mac</h2>
                <span>{app.subtitle}</span>
              </div>
            </div>

            <div className={st.license}>
              <div className={st.licenseTop}>
                <div>
                  <strong>Personal license</strong>
                  <span>One-time purchase for your Mac</span>
                </div>
                <span className={st.price}>{app.price ?? "Soon"}</span>
              </div>
              <ul>
                <li>
                  <Cpu size={16} /> Universal app for {app.chips}
                </li>
                <li>
                  <HardDrive size={16} /> {app.requires}, {app.size}
                </li>
                <li>
                  <Lock size={16} /> {app.privacy.title}. Runs on your Mac.
                </li>
              </ul>
            </div>

            {app.price && app.checkoutUrl ? (
              <a className={st.buy} href={app.checkoutUrl}>
                <Check size={18} /> Buy for {app.price}
              </a>
            ) : (
              <>
                <a className={st.buy} href={notify}>
                  <Bell size={18} /> Notify me when it&apos;s available
                </a>
                <p className={st.sheetNote}>
                  {app.name} isn&apos;t on sale yet. This opens an email to me; I&apos;ll write back once when it launches.
                </p>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
