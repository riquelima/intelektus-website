import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

/**
 * O jogo é um site estático dentro de public/jogo/. Em produção o Vercel
 * resolve o índice do diretório normalmente, mas no dev a Vite trata
 * qualquer rota sem extensão como SPA e devolveria o app React em
 * /jogo/. Este middleware resolve o índice do jogo antes do fallback.
 */
function jogoEstatico(): Plugin {
  return {
    name: "intelektus:jogo-estatico",
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = req.url || "";
        const caminho = url.split("?")[0];
        if (caminho === "/jogo" || caminho === "/jogo/") {
          req.url = "/jogo/index.html" + (url.includes("?") ? "?" + url.split("?")[1] : "");
        }
        next();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = req.url || "";
        const [caminho, query] = url.split("?");
        const qs = query ? `?${query}` : "";
        if (caminho === "/jogo" || caminho === "/jogo/") {
          req.url = `/jogo/index.html${qs}`;
        } else if (caminho === "/privacidade" || caminho === "/privacidade/" || caminho === "/politica-de-privacidade" || caminho === "/privacy") {
          req.url = `/privacidade.html${qs}`;
        } else if (caminho === "/termos" || caminho === "/termos/" || caminho === "/termos-de-uso" || caminho === "/terms") {
          req.url = `/termos.html${qs}`;
        }
        next();
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    jogoEstatico(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
