/** Smooth scroll to an in-page anchor id, leaving room for the fixed navbar. */
export function scrollToId(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 50;
  window.scrollTo({ top, behavior: "smooth" });
}
