import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

/** Rewrite MkDocs-era relative .md links to restored directory routes and
 * strip Material icon/attribute syntax so old pages render cleanly in Astro. */
function remarkLegacyDocs() {
  return (tree, file) => {
    const filePath = String(file.path ?? '').replaceAll('\\', '/');
    const docsAt = filePath.lastIndexOf('/docs/');
    const rel = docsAt >= 0 ? filePath.slice(docsAt + 6) : '';
    const dir = rel.includes('/') ? rel.slice(0, rel.lastIndexOf('/')) : '';
    const walk = (node) => {
      if (!node || typeof node !== 'object') return;
      if (node.type === 'link' && typeof node.url === 'string') {
        const [target, hash] = node.url.split('#');
        if (target.endsWith('.md') && !/^[a-z]+:/i.test(target)) {
          const parts = (dir ? dir.split('/') : []).concat(target.split('/'));
          const stack = [];
          for (const part of parts) { if (part === '..') stack.pop(); else if (part && part !== '.') stack.push(part); }
          let resolved = stack.join('/').replace(/\.md$/, '');
          if (resolved === 'index') resolved = '';
          else if (resolved.endsWith('/README')) resolved = resolved.slice(0, -7);
          else if (resolved.endsWith('/index')) resolved = resolved.slice(0, -6);
          node.url = `/${resolved ? resolved + '/' : ''}${hash ? '#' + hash : ''}`;
        }
      }
      if (node.type === 'text' && typeof node.value === 'string') {
        node.value = node.value
          .replace(/:(?:material|fontawesome|octicons)-[a-z0-9-]+:(?:\{[^}]*\})?/gi, '')
          .replace(/\{\s*\.[a-z0-9_ -]+\}/gi, '')
          .replace(/^!!!\s+\w+(?:\s+"([^"]*)")?/gm, (_m, t) => (t ? `**${t}**` : '**Note**'));
      }
      for (const child of node.children ?? []) walk(child);
    };
    walk(tree);
  };
}

export default defineConfig({
  site: 'https://repo-template.bardenhagen.xyz',
  output: 'static',
  compressHTML: true,
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  trailingSlash: 'always',
  image: { domains: ['images.unsplash.com'] },
  markdown: { remarkPlugins: [remarkLegacyDocs] },
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
});
