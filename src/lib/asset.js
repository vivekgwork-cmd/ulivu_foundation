// Content files store image paths relative to the site root ("images/foo.jpg"),
// or as absolute paths when Decap uploads them ("/ulivu_foundation/images/uploads/foo.jpg").
// This resolves either form against Vite's base URL so it works locally and on Pages.
export function asset(path) {
  if (!path) return "";
  if (/^(https?:)?\/\//.test(path) || path.startsWith("data:")) return path;
  const base = import.meta.env.BASE_URL;
  if (path.startsWith(base)) return path;
  return base + path.replace(/^\//, "");
}

export function paragraphs(text = "") {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

export function initials(name = "") {
  return name
    .replace(/^(dr\.?|prof\.?)\s+/i, "")
    .split(/[\s.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}
