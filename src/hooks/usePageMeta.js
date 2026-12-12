import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export const SITE_URL = "https://emyeeeel-portfolio.vercel.app";

// Finds a <meta> or <link> in <head> by its key attribute, creating it if
// the page doesn't have one yet.
function headTag(tag, keyAttr, keyValue) {
  let el = document.head.querySelector(`${tag}[${keyAttr}="${keyValue}"]`);
  if (!el) {
    el = document.createElement(tag);
    el.setAttribute(keyAttr, keyValue);
    document.head.appendChild(el);
  }
  return el;
}

// Sets what search engines read for the current page: its title,
// description and canonical URL (each page points at itself, never all at
// the home page), plus the matching link-preview tags. `noindex` keeps a
// page such as the 404 out of search results.
export default function usePageMeta({ title, description, noindex = false }) {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!title) return;
    const url = SITE_URL + (pathname === "/" ? "/" : pathname.replace(/\/$/, ""));

    document.title = title;
    headTag("meta", "property", "og:title").content = title;
    headTag("meta", "name", "twitter:title").content = title;
    headTag("meta", "property", "og:url").content = url;

    if (description) {
      headTag("meta", "name", "description").content = description;
      headTag("meta", "property", "og:description").content = description;
      headTag("meta", "name", "twitter:description").content = description;
    }

    const canonical = headTag("link", "rel", "canonical");
    const robots = headTag("meta", "name", "robots");
    if (noindex) {
      canonical.remove();
      robots.content = "noindex";
    } else {
      canonical.href = url;
      robots.content = "index, follow";
    }
  }, [title, description, noindex, pathname]);
}
