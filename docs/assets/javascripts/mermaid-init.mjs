import mermaid from "https://cdn.jsdelivr.net/npm/mermaid@12.0.0/dist/mermaid.esm.min.mjs";

mermaid.initialize({
  startOnLoad: false,
  securityLevel: "strict",
  theme: "neutral",
  look: "classic",
  flowchart: { htmlLabels: false, curve: "linear" },
  sequence: { useMaxWidth: true },
});

async function renderMermaid() {
  const nodes = document.querySelectorAll("pre.mermaid:not([data-processed])");
  if (!nodes.length) return;
  try {
    await mermaid.run({ nodes: Array.from(nodes) });
  } catch (error) {
    // Keep the source visible if rendering fails; CI also validates diagram syntax.
    console.error("Mermaid rendering failed", error);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", renderMermaid, { once: true });
} else {
  renderMermaid();
}

// MkDocs Material instant navigation: rerender diagrams after client-side page changes.
if (window.document$ && typeof window.document$.subscribe === "function") {
  window.document$.subscribe(() => renderMermaid());
}
