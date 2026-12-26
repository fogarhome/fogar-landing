# fogar-landing

La web pública de Fogar: Next 16 (App Router), React 19, Tailwind 4, next-intl, GSAP y three.js. La despliega Vercel al mergear en `main`. Specs, decisiones y estado están en el vault de Obsidian, no aquí.

## Comandos

```bash
pnpm install --frozen-lockfile
pnpm dev
pnpm lint && pnpm exec tsc --noEmit && pnpm test && pnpm build   # lo mismo que exige el CI (job `test`)
pnpm build && pnpm start                                         # para medir: nunca se mide con `pnpm dev`
```

## Dónde está cada cosa

| Zona | Archivos |
|---|---|
| Páginas (inglés en `/`, español en `/es`) | `app/[locale]/`: portada, `diy`, `fogar-tv`; textos en `messages/{en,es}.json`, `diy.*` y `tv.*` |
| Portada: recorrido por la sala | `components/fogar/direcciones/d/`: `DireccionD.tsx`, `guion.ts` (paradas), `hilo.ts` y `gl.ts` (WebGL) |
| Secuencia ligada al scroll | `components/fogar/ScrollSequence.tsx`, `secuencia.ts`; fotogramas AVIF en `public/media/secuencia/v6/` (19 MB) |
| Resto de la portada, TV, DIY, cabecera y pie | `components/fogar/{landing,tv,diy,sitio,linea-viva}/` |
| SEO y datos | `lib/`, `app/sitemap.ts`, `app/robots.ts`, `app/llms.txt/` |

## Reglas

- Los fotogramas de `v6` se sirven con caché inmutable: si cambia uno, va todo a una carpeta `v7` y se actualizan sus rutas. Nunca se sobrescriben.
- `app/fogar-tokens.css` es una copia de `fogar-brand`: no se edita aquí.
- Todo texto visible existe en inglés y en español (`tests/i18n.test.ts`).
- El **modo fijo** (móvil, táctil, ventanas de 3:2 o menos y «reducir movimiento») no carga WebGL. Las paradas siguen siempre en el DOM para teclado y lectores de pantalla. Ninguna mejora de velocidad rompe esto ni cambia el aspecto sin que lo pida Sito.
- Antes de usar una API de Next, mira su guía en `node_modules/next/dist/docs/`: esta versión cambia cosas.
- Commits convencionales: `feat:` y `fix:` publican versión. A `main` solo se llega por PR y la mergea Sito.

## Trabajo con subagentes

- A cada subagente: un objetivo, sus archivos, qué queda fuera, cómo se comprueba que está hecho y qué debe devolver.
- Leer, medir y revisar se reparte sin límite. Dos agentes no editan a la vez el mismo archivo; `ScrollSequence.tsx`, `secuencia.ts` y `direcciones/d/` cuentan como una sola unidad.
- Quien escribe un cambio no lo revisa. Agentes del repo (`.claude/agents/`): `perf-investigator` (mide y no toca el producto), `implementer` (en su worktree) y `change-reviewer` (intenta tumbar el cambio y sus cifras).
- Una mejora de velocidad lleva antes y después con el mismo guion, la misma máquina y el mismo perfil (móvil y escritorio): LCP, INP, CLS, JS transferido, bytes de imagen y fotogramas largos al hacer scroll. Sin ganancia medida no hay cambio.

@AGENTS.md
