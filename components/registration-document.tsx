"use client";

import { useState, type ReactNode } from "react";
import { ModalDialog } from "@/components/modal-dialog";
import styles from "./company-agreement.module.css";

export function RegistrationDocument({ title, version, children }: { title: string; version: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return <>
    <button type="button" className={styles.documentLink} onClick={() => setOpen(true)}>Läs {title.toLocaleLowerCase("sv-SE")}</button>
    {open && <ModalDialog label={title} className={styles.document} onClose={() => setOpen(false)}>
      <header className={styles.documentHeader}>
        <div><h2>{title}</h2><p>Version {version}</p></div>
        <button type="button" className="secondary-btn" onClick={() => setOpen(false)}>Stäng</button>
      </header>
      <div className={styles.documentBody} tabIndex={0}>{children}</div>
    </ModalDialog>}
  </>;
}
