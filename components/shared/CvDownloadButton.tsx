"use client";

import { useId, useRef } from "react";
import { RESUME_LIST } from "../../lib/cv";
import { Button } from "../ui/Button";

interface CvDownloadButtonProps {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  align?: "left" | "right";
}

export function CvDownloadButton({
  variant = "ghost",
  size = "md",
  className,
}: CvDownloadButtonProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  return (
    <div className={className}>
      <Button variant={variant} size={size} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        View CV <span aria-hidden="true">↗</span>
      </Button>
      <dialog className="paper-dialog cv-dialog" ref={dialog} aria-labelledby={titleId} onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) event.currentTarget.close();
      }}>
        <div className="dialog-heading">
          <h2 id={titleId}>Curriculum vitae</h2>
          <form method="dialog"><button className="paper-link" type="submit">Close</button></form>
        </div>
        {RESUME_LIST.map((track) => (
          <section key={track.id} className="resume-entry">
            <h3>{track.title}</h3>
            <p>{track.shortDescription}</p>
            <div className="paper-actions">
              <a className="paper-link" href={track.path} target="_blank" rel="noopener noreferrer">Preview PDF <span className="sr-only">· {track.title} (opens in a new tab)</span></a>
              <a className="paper-button" href={track.path} download={track.filename}>Download PDF <span className="sr-only">· {track.title}</span></a>
            </div>
          </section>
        ))}
      </dialog>
    </div>
  );
}

export default CvDownloadButton;
