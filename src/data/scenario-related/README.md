# Related scenario editorial index

The files are keyed by the English `translationKey`, filed under that case's frontmatter `domain`. Rank links for the **source** case; there is no inferred reverse edge and no same-domain fallback. Translations reuse the ranked cases, then resolve each target to the reader's language when a published version exists, otherwise visibly to English.

How to choose a peer:

1. Start with the task the reader has to complete. Compare the title and description, then check audience, tool, output or location where it matters. A `direct` peer helps with the same concrete decision or workflow, not just the same broad category.
2. An `adjacent` case must help with a concrete next step or with a particular method the reader can reuse. Identify it in the reason; where laws, eligibility, prices or healthcare differ, do not treat another jurisdiction or product as evidence for this one. Geography and generic words like “budget” are not sufficient on their own.
3. Store each peer as `[translationKey, reason, "direct" | "adjacent"]`, ordered by usefulness for this source. Aim for 3–5. If the catalog really has fewer, use a `gap` note naming the missing comparison, instead of inventing weaker links. The reasons are editorial notes, not UI copy.

The visible anchor is the target's actual title. Do not manually copy titles or hrefs into the index: the build resolves the current published routes and titles. When adding cases, add a row for each new translation key; check gaps that the new case may fill. Run `npm run build && node scripts/verify-scenarios-build.mjs` to check every locale, the visible markup, the published targets, and the editorial coverage.
