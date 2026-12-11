/* ==========================================================
   prerender-legal · pré-renderiza /privacidade e /termos em HTML estático

   Gera dist/privacidade.html e dist/termos.html a partir dos próprios
   componentes React usando Vite SSR, garantindo que crawlers sem
   execução de JavaScript (como o verificador de branding e OAuth
   do Google Cloud Console) recebam o conteúdo completo imediatamente
   com status HTTP 200.

   Uso: node scripts/prerender-legal.mjs (executado após vite build)
   ========================================================== */
import { build } from "vite";
import { readFile, writeFile, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const aqui = dirname(fileURLToPath(import.meta.url));
const raiz = resolve(aqui, "..");
const distDir = join(raiz, "dist");
const templatePath = join(distDir, "index.html");
const ssrOutDir = join(raiz, ".prerender-ssr-tmp");

if (!existsSync(templatePath)) {
  console.error("[prerender-legal] dist/index.html não encontrado. Execute vite build antes.");
  process.exit(1);
}

const ROUTES = [
  {
    route: "/privacidade",
    outFile: join(distDir, "privacidade.html"),
    canonical: "https://www.intelektus.com.br/privacidade",
    title: "Política de Privacidade e Proteção de Dados | Intelektus",
    description:
      "Política de Privacidade de 66.546.569 HENRIQUE SOUZA LIMA (INTELEKTUS, CNPJ 66.546.569/0001-65) em conformidade com a LGPD e Google API Services User Data Policy (Limited Use) para Login Google, Google Sheets e Google Drive.",
  },
  {
    route: "/termos",
    outFile: join(distDir, "termos.html"),
    canonical: "https://www.intelektus.com.br/termos",
    title: "Termos e Condições Gerais de Uso | Intelektus",
    description:
      "Termos de Uso do site e do aplicativo Intelektus (66.546.569 HENRIQUE SOUZA LIMA, CNPJ 66.546.569/0001-65), incluindo integrações Google Login, Google Sheets e Google Drive.",
  },
];

function escapeAttr(value) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function injectPageHtml(templateHtml, meta, bodyHtml) {
  let html = templateHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttr(meta.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeAttr(meta.canonical)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`
  );

  html = html.replace(
    "</head>",
    `    <link rel="canonical" href="${escapeAttr(meta.canonical)}" />\n  </head>`
  );

  html = html.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`);
  return html;
}

try {
  await rm(ssrOutDir, { recursive: true, force: true });

  await build({
    root: raiz,
    logLevel: "silent",
    build: {
      ssr: join(raiz, "src", "entry-legal-prerender.tsx"),
      outDir: ssrOutDir,
      emptyOutDir: true,
      rollupOptions: {
        output: {
          entryFileNames: "entry-legal-prerender.mjs",
        },
      },
    },
  });

  const ssrEntryUrl = pathToFileURL(join(ssrOutDir, "entry-legal-prerender.mjs")).href;
  const { renderLegalRoute } = await import(ssrEntryUrl);
  const templateHtml = await readFile(templatePath, "utf-8");

  for (const page of ROUTES) {
    const bodyHtml = renderLegalRoute(page.route);
    if (!bodyHtml || bodyHtml.length < 500) {
      throw new Error(`Pré-renderização gerou conteúdo insuficiente para ${page.route}`);
    }
    const finalHtml = injectPageHtml(templateHtml, page, bodyHtml);
    await writeFile(page.outFile, finalHtml, "utf-8");
    console.log(`[prerender-legal] gerado ${page.outFile} (${(finalHtml.length / 1024).toFixed(1)} kB)`);
  }
} finally {
  await rm(ssrOutDir, { recursive: true, force: true });
}
