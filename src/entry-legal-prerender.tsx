import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import Privacidade from "./pages/Privacidade";
import Termos from "./pages/Termos";

export function renderLegalRoute(route: "/privacidade" | "/termos"): string {
  return renderToString(
    <StaticRouter location={route}>
      {route === "/privacidade" ? <Privacidade /> : <Termos />}
    </StaticRouter>
  );
}
