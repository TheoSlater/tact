import { existsSync } from 'node:fs';
import { basename } from 'node:path';
import type { Plugin } from 'vite';

/**
 * Each component keeps its stylesheet beside it (Button.tsx + Button.css). This plugin links
 * them without a CSS import in the source, so generated .d.ts files never reference CSS.
 *  - Dev and build: the import is added while the component is transformed.
 *  - Library build: Vite moves CSS out of JS, so the import is restored in the output chunk.
 */
export function componentCss(): Plugin {
  return {
    name: 'tact-component-css',
    enforce: 'pre',
    transform(code, id) {
      if (!id.endsWith('.tsx')) return null;
      const css = id.replace(/\.tsx$/, '.css');
      if (!existsSync(css)) return null;
      return { code: `import './${basename(css)}';\n${code}`, map: null };
    },
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        for (const item of Object.values(bundle)) {
          if (item.type !== 'chunk') continue;
          const css = item.fileName.replace(/\.js$/, '.css');
          if (bundle[css]) item.code = `import './${basename(css)}';\n${item.code}`;
        }
      },
    },
  };
}
