
const wasmURL =
  "https://cdn.jsdelivr.net/npm/stockfish@17.1.0/src/stockfish-17.1-lite-single-03e3232.wasm";

self.Module = {
  locateFile: function(path) {
    if (path.endsWith(".wasm")) {
      return wasmURL;
    }
    return path;
  }
};

importScripts(
  "https://cdn.jsdelivr.net/npm/stockfish@17.1.0/src/stockfish-17.1-lite-single-03e3232.js"
);
