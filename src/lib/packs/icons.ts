// Pack icons: one hand-drawn set on a 24×24 grid with a single stroke weight, so
// the ten cards read as one family at any size. Inline SVG — no icon font, no
// image request. Classes inside the paths are styled by PackIcon.astro:
//   f = soft duotone fill behind the stroke, s = solid accent (no stroke).
import type { PackKey } from "./catalog";

export const packIcons: Record<PackKey, string> = {
  summon:
    '<path class="f" d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/><path class="s" d="M18 2.6l.55 1.35 1.35.55-1.35.55L18 6.4l-.55-1.35-1.35-.55 1.35-.55z"/>',
  metaphysics:
    '<path class="f" d="M12 3.5c.7 4.6 3.9 7.8 8.5 8.5-4.6.7-7.8 3.9-8.5 8.5-.7-4.6-3.9-7.8-8.5-8.5 4.6-.7 7.8-3.9 8.5-8.5z"/><circle class="s" cx="19" cy="4.8" r="1.1"/><circle class="s" cx="5" cy="19.2" r=".8"/>',
  aivideo:
    '<rect class="f" x="2.8" y="4.8" width="18.4" height="14.4" rx="3.6"/><path class="s" d="M10 9.1v5.8a.6.6 0 0 0 .92.5l4.7-2.9a.6.6 0 0 0 0-1l-4.7-2.9a.6.6 0 0 0-.92.5z"/>',
  equity:
    '<path class="f" d="M3.5 16.5l5.2-5.2 4.1 3.1L20 7.2V20H3.5z" stroke="none"/><path d="M3.5 16.5l5.2-5.2 4.1 3.1L20 7.2"/><path d="M15 7.2h5v5"/><path d="M3.5 20.5h17" stroke-opacity=".45"/>',
  "content-research":
    '<circle class="f" cx="10.5" cy="10.5" r="6.6"/><path d="M15.4 15.4l5.1 5.1"/><path d="M7.6 9.2h5.8M7.6 12.2h3.6"/>',
  programming:
    '<rect class="f" x="2.8" y="3.8" width="18.4" height="16.4" rx="3.6" stroke="none"/><path d="M8.6 8.4L5 12l3.6 3.6M15.4 8.4L19 12l-3.6 3.6M13.2 6.8l-2.4 10.4"/>',
  "data-studio":
    '<rect class="f" x="3" y="3" width="18" height="18" rx="3.8"/><path d="M8 16.8v-3.6M12 16.8V7.6M16 16.8v-6.2"/>',
  "talking-head":
    '<path d="M3.5 7.5h8.2M18.3 7.5h2.2M3.5 16.5h2.2M12.3 16.5h8.2"/><circle class="f" cx="15" cy="7.5" r="3.1"/><circle class="f" cx="9" cy="16.5" r="3.1"/>',
  "creative-writing":
    '<path class="f" d="M12 21.2L6.3 12.6 8.6 4.8h6.8l2.3 7.8z"/><path d="M12 21.2v-7.4"/><circle cx="12" cy="12.4" r="1.4"/><path d="M8.2 2.8h7.6"/>',
  "pet-care":
    '<ellipse class="f" cx="12" cy="16" rx="4.4" ry="3.7"/><circle class="f" cx="6" cy="10.8" r="1.9"/><circle class="f" cx="9.6" cy="6.6" r="2"/><circle class="f" cx="14.4" cy="6.6" r="2"/><circle class="f" cx="18" cy="10.8" r="1.9"/>'
};
