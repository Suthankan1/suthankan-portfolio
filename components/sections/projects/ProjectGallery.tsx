"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import type { FeatureScreenshot } from "../../../lib/data/case-studies";
import "yet-another-react-lightbox/styles.css";

const Lightbox = dynamic(() => import("yet-another-react-lightbox"), { ssr: false });

export function ProjectGallery({ features }: { features: FeatureScreenshot[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <>
      <div className="project-gallery">
        {features.map((feature, position) => (
          <figure key={feature.src}>
            <div className="work-image">
              <Image src={feature.src} alt={feature.alt} fill sizes="(min-width: 900px) 390px, 90vw" />
            </div>
            <figcaption>
              <p>{feature.caption}</p>
              <button className="paper-link" type="button" onClick={(event) => {
                trigger.current = event.currentTarget;
                setIndex(position);
              }}>Enlarge image <span className="sr-only">· {feature.alt}</span></button>
            </figcaption>
          </figure>
        ))}
      </div>
      {index !== null && (
        <Lightbox open index={index} close={() => {
          setIndex(null);
          requestAnimationFrame(() => trigger.current?.focus());
        }} carousel={{ finite: true }} slides={features.map(({ src, alt }) => ({ src, alt }))} />
      )}
    </>
  );
}
