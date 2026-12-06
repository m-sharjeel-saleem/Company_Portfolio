import type { CSSProperties, ReactNode } from "react";

type Props = { children: ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "li" | "article" | "section"; fade?: boolean };

/**
 * Server-rendered wrapper. One shared observer (RevealObserver) adds `is-in`
 * when it scrolls into view; CSS does the fade and lift. Content is fully
 * visible without JavaScript and for reduced-motion visitors.
 */
export default function Reveal({ children, delay = 0, y = 22, className, as: Tag = "div", fade = true }: Props) {
  const style = { "--rv-d": `${delay}s`, "--rv-y": `${y}px` } as CSSProperties;
  return (
    <Tag className={className} data-rv={fade ? "fade" : "lift"} style={style}>
      {children}
    </Tag>
  );
}
