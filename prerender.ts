import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import react from "@vitejs/plugin-react";
import { build, type Plugin } from "vite";

const SITE = "https://nextjillion.com";

/**
 * After the normal build, write one finished HTML file per page, with that page's own
 * title, description and text. Search engines and AI tools that do not run JavaScript
 * can then read the site. In the browser, React replaces the text as it starts.
 */
export function prerender(): Plugin {
  let outDir = "dist";
  let root = "";
  return {
    name: "nextjillion-prerender",
    apply: "build",
    configResolved(config) {
      root = config.root;
      outDir = path.resolve(root, config.build.outDir);
    },
    async closeBundle() {
      const serverDir = path.resolve(root, "node_modules/.prerender");
      await build({
        configFile: false,
        root,
        logLevel: "error",
        publicDir: false,
        plugins: [react()],
        build: { ssr: "src/App.tsx", outDir: serverDir, emptyOutDir: true },
      });
      const entry = pathToFileURL(path.join(serverDir, "App.js")).href;
      const app = await import(`${entry}?${Date.now()}`);
      const { renderToString } = await import("react-dom/server");
      const { createElement } = await import("react");
      const template = fs.readFileSync(path.join(outDir, "index.html"), "utf8");

      const escape = (text: string) =>
        text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
      const swap = (html: string, find: RegExp, replacement: string) => {
        if (!find.test(html)) this.error(`Could not find ${find} in index.html`);
        return html.replace(find, () => replacement);
      };

      const write = (page: string, file: string, listed: boolean) => {
        const body = renderToString(createElement(app.default, { startPath: page }));
        const title = escape(app.pageInfo(page).title);
        const description = escape(app.pageInfo(page).description);
        let html = template;
        html = swap(html, /<title>.*?<\/title>/, `<title>${title}</title>`);
        html = swap(
          html,
          /<meta name="description"[^>]*>/,
          `<meta name="description" content="${description}">`,
        );
        html = swap(
          html,
          /<meta property="og:title"[^>]*>/,
          `<meta property="og:title" content="${title}">`,
        );
        html = swap(
          html,
          /<meta property="og:description"[^>]*>/,
          `<meta property="og:description" content="${description}">`,
        );
        html = swap(
          html,
          /<meta name="robots"[^>]*>/,
          listed
            ? `<link rel="canonical" href="${SITE}${page}" />\n    <meta property="og:url" content="${SITE}${page}" />`
            : '<meta name="robots" content="noindex" />',
        );
        html = swap(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`);
        const target = path.join(outDir, file);
        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.writeFileSync(target, html);
      };

      for (const page of app.mainPaths)
        write(page, page === "/" ? "index.html" : `${page}.html`, true);
      for (const page of app.quietPaths) write(page, `${page}.html`, page !== "/leads");
      write("/404", "404.html", false);

      const urls = app.mainPaths.map((page: string) => `  <url><loc>${SITE}${page}</loc></url>`);
      fs.writeFileSync(
        path.join(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
      );
    },
  };
}
