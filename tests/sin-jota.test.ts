import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";

// La web da la migración por terminada: ningún texto visible dice Jota. Excepciones: el correo, hasta que cambie el
// dominio, y las direcciones de los repos que aún no se han renombrado en GitHub (lib/repos.ts; el texto visible dice fogar-*).
const permitido = /contacto@jota-project\.com|"jota-(transcriber|speaker|wake-trainer)"/g;
const raiz = path.resolve(__dirname, "..");
const archivos = [
  ...readdirSync(path.join(raiz, "messages")).map((f) => path.join("messages", f)),
  "lib/repos.ts",
  "components/fogar/landing/Resto.tsx",
  "components/fogar/sitio/Pie.tsx",
  "components/fogar/sitio/Cabecera.tsx",
  "components/fogar/direcciones/d/DireccionD.tsx",
  "components/fogar/direcciones/d/tele.ts",
];

describe("sin rastro de Jota", () => {
  it.each(archivos)("%s", (f) => {
    const texto = readFileSync(path.join(raiz, f), "utf8").replace(permitido, "");
    expect(texto).not.toMatch(/jota/i);
  });
});
