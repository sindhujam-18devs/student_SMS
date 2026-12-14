import Module from 'node:module';

const originalResolveFilename = Module._resolveFilename;

// Use Rollup's WASM build when the host policy blocks native Node addons.
Module._resolveFilename = function resolveFilename(request, ...args) {
  if (request === 'rollup') {
    request = '@rollup/wasm-node';
  } else if (request === 'rollup/parseAst') {
    request = '@rollup/wasm-node/parseAst';
  }
  return originalResolveFilename.call(this, request, ...args);
};

const { build } = await import('vite');
await build();
