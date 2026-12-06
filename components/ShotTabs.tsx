"use client";

import Image from "next/image";
import { useState } from "react";

type Shot = { src: string; label: string; url: string; alt: string };

export default function ShotTabs({ shots, priority }: { shots: Shot[]; priority?: boolean }) {
  const [i, setI] = useState(0);
  const s = shots[i];
  return (
    <>
      <div className="pin" style={{ transform: "rotate(-.6deg)" }}>
        <i className="pin__tape" />
        <div className="shot-bar">{s.url}</div>
        <a href={s.src} target="_blank" rel="noopener noreferrer" aria-label={`Open ${s.alt} full size`}>
          <Image src={s.src} alt={s.alt} width={1600} height={1000} sizes="(max-width: 1240px) 94vw, 1180px" priority={priority} style={{ width: "100%", height: "auto" }} />
        </a>
      </div>
      {shots.length > 1 && (
        <div className="shot-tabs" role="tablist">
          {shots.map((x, j) => (
            <button key={x.src} type="button" role="tab" aria-selected={j === i} onClick={() => setI(j)}>{x.label}</button>
          ))}
        </div>
      )}
    </>
  );
}
