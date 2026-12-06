export type Prefill = { need?: string; pain?: string };
export const PREFILL_EVENT = "brief:prefill";

/** Fill the contact brief from anywhere on the page, then scroll to it. */
export function prefillBrief(detail: Prefill) {
  window.dispatchEvent(new CustomEvent<Prefill>(PREFILL_EVENT, { detail }));
}
