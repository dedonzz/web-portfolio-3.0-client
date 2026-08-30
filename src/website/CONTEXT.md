# Website

The personal portfolio site: a single-page, bilingual (EN/ZH) site presenting the owner's background and work. The aviation theme lives entirely in the visuals — color palette, iconography, and the isometric day/night flight scene — not in the naming. Section and nav labels are literal (e.g. "Experience", not a flight-journey metaphor).

## Language

**Section**:
One of the top-level, literally-named parts of the single page (Hero, About, Experience, Projects, Education, Resume, Contact). Marquee is a decorative scrolling strip between Hero and About and is not nav-linked, so it isn't a Section in this sense.
_Avoid_: Page, tab (the site is a single page, not multiple routes)

**Hero**:
The top section: navbar, the owner's name as a huge gradient heading, a tagline, and the Scene Backdrop as a mouse-following visual. Not nav-linked itself — it's what you see before scrolling to any nav target.

**About**:
The section with a longer, scroll-revealed bio paragraph and four corner aviation icons (compass, altimeter, cloud, aircraft silhouette).

**Experience**:
A single merged, chronological list of all professional roles, rendered as a numbered list (white background). Formal jobs and other significant experience are not tracked as separate lists — one timeline, not two.
_Avoid_: Flight Log, Work, Career, Employment

**Education**:
A chronological list of schools/degrees, rendered as a numbered list (white background), the same visual pattern as Experience but a distinct section.
_Avoid_: Flight School, Academic background, Studies

**Projects**:
A Featured Projects showcase (stacking cards with images) followed by a plain list of the remaining, non-featured Project Entries (GitHub links only, no images).
_Avoid_: Hangar, Portfolio, Work samples

**Resume**:
Download links for the resume PDF, styled like a boarding pass. Two separate PDFs exist, one per language; there is no single bilingual PDF. Rendered together with Contact in a single closing page section, but the two remain distinct concepts.
_Avoid_: Boarding Pass, CV, Resume download

**Contact**:
Direct contact channels (email, GitHub, LinkedIn). No contact form or backend; this context is a static site. Rendered together with Resume (see Resume).
_Avoid_: Control Tower, Contact form, Get in touch

**Experience Entry**:
One item in Experience: an organization, a role, a period, and a description. Does not distinguish "job" from "experience" — that distinction was explicitly rejected to avoid two overlapping timelines.

**Project Entry**:
One item in Projects: a title, description, GitHub URL, optional demo URL, an optional free-text context label (e.g. a company name or "Personal project"), and up to three optional images.
_Avoid_: Portfolio piece, work sample

**Featured Project**:
A Project Entry flagged to appear in the Projects section's stacking-card showcase instead of its plain GitHub-link list. Only a Project Entry with at least one image can be featured — the showcase's layout depends on having something to show in its image grid. A Featured Project is not formally linked to a specific Experience Entry — the context label on a Project Entry is a hint, not a foreign key.

**Locale**:
One of `en` or `zh`. Every piece of copy and data (dictionary strings, Education/Experience/Project entries, resume links) carries both, keyed by Locale. There is no default-language fallback: both must always be supplied.

**Theme Preference**:
One of `system`, `light`, or `dark`, stored per-visitor in `localStorage`. `system` defers to the OS `prefers-color-scheme`; `light`/`dark` are an explicit override. This is distinct from the resolved day/night art shown in the Scene Backdrop, which is a direct function of the current theme, not a separate setting.

**Scene Backdrop**:
The isometric diorama illustration (sky, sun/moon, hills, runway, terminal, plane) shown in Hero, where it also doubles as the mouse-following (magnetic) visual. Has a day look and a night look, driven entirely by CSS custom properties that flip with the resolved theme — there is no separate "day/night" toggle independent of light/dark mode.
