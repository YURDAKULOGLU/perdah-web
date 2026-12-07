# Perdah Oto Bakım: website

The website of this piece, in its own git repository. It is shown in public as the studio's work.
A customer of this business should find what they came for and get in touch; a person who runs a
business like this one should open it on their phone and want the same for theirs. `CLAUDE.md` is
this same file.

The whole job is yours: the idea, the design, the stack, the build and the finishing. Below is
what you have. Read what each tool can do, in full, before you start. Then finish the site so that
it impresses.

## What you have

- `../piece.yaml`: the record of the business: brand, identity, facts. `python ../studio.py brief`
  prints it.
- This folder holds nothing but this map: the stack is yours. Node 22 and pnpm are installed
  (Node 22 is under `nvm`; put its folder first on PATH for a command instead of switching
  versions).
- `python ../studio.py media ...`: pictures and video into `../media/`: image generation, stock
  search, cutout, upscale, grade, web copies, clips; each file's origin is recorded. The Higgsfield
  connector, when the session has it: image and video generation, image-to-video.
- `python ../studio.py shelf sheet "<need>" --surface site`: ready parts with previews
  (components, motion mechanisms); `shelf add <id>` takes one.
- `Sablonlar/product_templates/website/src/capabilities/` (from the Ajans root): working code to
  take: WhatsApp lead with a prefilled message, before/after, map and hours, Google reviews,
  analytics, guide search.
- `python Araclar/website_evidence_capture/main.py --action mirror --url <url>` (from the Ajans
  root): a local copy of any live site, with its code.
- A browser (Playwright) to look at any site, and at your own at any width.
- `python ../studio.py show --url <where your site is served>`: records the site at 1440 and 390
  and builds the page the owner opens.
- This repository is on GitHub as `YURDAKULOGLU/perdah-web` (public), and its `main` branch is what
  `https://yurdakul.net.tr/perdah/` serves. The showcase takes a push within about fifteen minutes, builds it
  and puts it under that path; if a commit does not build it keeps serving the last one that did.
  It runs `build:preview` (or `build`) from `package.json` with `PREVIEW_BASE_PATH=/perdah` and
  takes the static site from `dist-preview/` (or `out/`, `dist/`, `build/`); a repository with no
  `package.json` is served as it is. Local links sit under `/perdah/`. The showcase's
  Content-Security-Policy lets scripts, styles, fonts, images, video and requests come from its own
  origin only (inline scripts and styles work; links out work), and one file can be 25 MiB at most.
  Other branches are not served.
- `showcase.json` in the repository root is the site's tile in the showcase's work gallery: `name`,
  `role` and `detail` (a string, or `{"tr": ..., "en": ...}`), `shot` and `logo` (paths in this
  repository), `plate` (`light` or `dark`: the plate behind the logo).
- `python ../studio.py live`: what is on GitHub, what the showcase serves now, the address.

## Lines that hold

The business is invented, so it uses no real business's name, logo, address, phone, reviews or
customers, and no readable number plate of a real car. When it is shown in public it says that the
business is invented.


Secrets never enter the repository.
