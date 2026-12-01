import { GITHUB_ORG } from "./github";

/*
 * Todos los enlaces a repos de Fogar que enseña la web, en un solo sitio.
 * Los marcados «sin migrar» siguen en GitHub con el nombre antiguo: se enlaza ese, que es el que existe.
 * Cuando se renombren, GitHub redirige el nombre viejo; entonces se cambian aquí y se quita la excepción del
 * test que vigila el nombre antiguo. Comprobado el 2026-12-01.
 */
const repo = (nombre: string) => `${GITHUB_ORG}/${nombre}`;

export const REPOS = {
  gateway: repo("fogar-gateway"), // renombrado
  tv: repo("fogar-tv"), // renombrado
  transcriber: repo("jota-transcriber"), // sin migrar
  speaker: repo("jota-speaker"), // sin migrar
  wakeTrainer: repo("jota-wake-trainer"), // sin migrar
} as const;

/** Protocolo del cliente, en el gateway (fijado a un commit para que no se mueva). */
export const PROTOCOLO = `${REPOS.gateway}/blob/62b66ef/docs/client-protocol.md`;

/** Instalación en un paso: Linux con systemd de usuario y OpenClaw 2026.6.11 o posterior. */
export const INSTALL = `curl -fsSL ${REPOS.gateway}/releases/latest/download/install.sh | sh`;
