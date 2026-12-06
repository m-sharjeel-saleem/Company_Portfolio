"use client";

import * as Accordion from "@radix-ui/react-accordion";
import type { FaqGroup } from "@/lib/content";

export default function Faq({ groups }: { groups: FaqGroup[] }) {
  return (
    <div className="faq__list">
      {groups.map((g) => (
        <div className="faq__group" key={g.group}>
          <p className="faq__gl">{g.group}</p>
          <Accordion.Root type="single" collapsible>
            {g.items.map(([q, a]) => (
              <Accordion.Item key={q} value={q} className="faq__item">
                <Accordion.Header asChild>
                  <h3 style={{ all: "unset", display: "block" }}>
                    <Accordion.Trigger className="faq__trigger">
                      <span>{q}</span>
                      <span aria-hidden="true">+</span>
                    </Accordion.Trigger>
                  </h3>
                </Accordion.Header>
                <Accordion.Content className="faq__content">
                  <p>{a}</p>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>
      ))}
    </div>
  );
}
