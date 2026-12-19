# Eruo landing page

The landing uses Astro, Tailwind CSS and the same Starwind Select and Field
components as Tibicen. With Node.js and the pinned pnpm version, run these
commands from the repository root.

```sh
pnpm --dir landing install --frozen-lockfile
pnpm --dir landing dev
```

Open [English](http://127.0.0.1:8372/), [Russian](http://127.0.0.1:8372/ru/),
or [Simplified Chinese](http://127.0.0.1:8372/zh/).
The interactive prompt builder and the Markdown guides use the same source
blocks in [English](../docs/SCOUT_PROMPTS.md),
[Russian](../docs/SCOUT_PROMPTS_ru.md), and [Chinese](../docs/SCOUT_PROMPTS_zh.md).
Put the two starting blocks first. Add or remove optional blocks in all three
guides together. The build recognizes
level-three headings immediately followed by fenced `text` blocks.

Run `pnpm --dir landing build` to generate the
[Cloudflare Pages Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/)
artifact in `landing/dist/`.

The public build includes the notices for [Tibicen](public/licenses/tibicen.txt),
[Starwind UI](public/licenses/starwind.txt), and [Tailwind CSS](public/licenses/tailwindcss.txt).
