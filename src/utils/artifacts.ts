import { getRelativeLocaleUrl } from "astro:i18n";
import config from "@/config";

/** Адрес страницы артефакта: `polar-mail` → `/artifacts/polar-mail/`. */
export function getArtifactUrl(slug: string): string {
  const url = getRelativeLocaleUrl(config.site.lang, `artifacts/${slug}`);
  return url.replace(/\/*$/, "/");
}

// Начало документа до содержимого страницы. Теги <head> и <body> в HTML
// необязательны, поэтому их может не быть.
const PRELUDE =
  /^\s*(?:(?:<!doctype[^>]*>|<\/?html[^>]*>|<\/?head[^>]*>|<meta[^>]*>|<link[^>]*>|<base[^>]*>|<title[^>]*>[\s\S]*?<\/title>|<style[^>]*>[\s\S]*?<\/style>|<script[^>]*>[\s\S]*?<\/script>|<!--[\s\S]*?-->)\s*)*/i;

/** Добавляет в страницу теги для <head> и ссылку в начало <body>. */
export function decorateArtifact(
  source: string,
  head: string,
  bodyStart: string
): string {
  const prelude = source.match(PRELUDE)?.[0] ?? "";
  const rest = source.slice(prelude.length);
  const headEnd = prelude.toLowerCase().lastIndexOf("</head>");
  const at = headEnd === -1 ? prelude.length : headEnd;
  const bodyTag = rest.match(/^<body([^>]*)>/i);

  return (
    prelude.slice(0, at) +
    head +
    prelude.slice(at) +
    `<body${bodyTag?.[1] ?? ""} data-pagefind-body>${bodyStart}` +
    rest.slice(bodyTag?.[0].length ?? 0)
  );
}
