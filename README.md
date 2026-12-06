# fogar-landing

La web de Fogar: Next 16, React 19, Tailwind 4 y next-intl (inglés en `/`, español en `/es`).

```bash
pnpm install
pnpm dev
pnpm test
```

- `app/[locale]/`: la página pública.
- `public/media/secuencia/v6/`: fotogramas de la escena de la portada (si cambian, van a una carpeta `v7`: se sirven con caché inmutable).
- `app/fogar-tokens.css`: copia de los tokens de `fogar-brand`; no se edita aquí.

El CI (`.github/workflows/ci.yml`) pasa lint, tipos, tests y `next build`; su job `test` es el check obligatorio de `main`. Al mergear en `main`, la release común de `fogarhome/.github` saca versión, `CHANGELOG.md` y tag según los commits convencionales (`feat:`, `fix:`). La web la despliega Vercel.

Specs, decisiones y estado del proyecto están en el vault de Obsidian, no en este repo.
