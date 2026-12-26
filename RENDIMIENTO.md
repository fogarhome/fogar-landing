# Trabajo de velocidad

Son requisitos, no papeles: quien dirige decide cómo reparte el trabajo.

## Medir

- Siempre el build de producción (`pnpm build && pnpm start`), en un puerto propio, con la caché fría y con dos perfiles: móvil (limitado) y escritorio. Con un navegador que ya esté en la máquina, sin añadir dependencias al repo.
- Al menos cinco pasadas por caso; se da la mediana y la dispersión.
- Qué se mira: LCP, INP, CLS, JavaScript transferido, bytes de imagen, orden de descarga de los fotogramas y fotogramas largos al hacer scroll.
- Un servidor no tiene GPU: sus tiempos de WebGL sirven para comparar antes y después, no dicen lo que ve un visitante.
- Sospechosos habituales: lo que bloquea el LCP, JavaScript que la primera vista no necesita, componentes de cliente que podrían ser de servidor, decodificar imágenes en el hilo principal, trabajo por evento de scroll, listeners y memoria de GPU sin soltar.

## Un hallazgo

Archivo y línea, qué pasa, coste medido, cambio propuesto, mejora esperada, riesgo visual o de accesibilidad y el comando que repite la cifra. Sin medida es una hipótesis. «Aquí no hay nada que merezca la pena» es un resultado válido.

## Un cambio

- Antes y después con el mismo guion, máquina y perfil. Si la mejora no supera el ruido, se descarta.
- Lo mínimo que arregla la causa, sin dependencias nuevas ni cambios de aspecto, texto o movimiento. Un commit por cambio, con las dos cifras.
- Lint, tipos, tests y build en verde. Si se puede ver, capturas de antes y después en los dos idiomas, en escritorio, en móvil y con «reducir movimiento».

## La revisión

Alguien que no lo escribió repite la medida y busca lo que suele romper una mejora de velocidad: parpadeos y saltos, fotogramas que faltan en un scroll rápido, el modo fijo, el orden del teclado, las páginas en español, el SEO, fotogramas cacheados y contextos WebGL sin liberar.
