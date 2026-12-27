
var Module = {
  locateFile: function(path) {
    if (path.endsWith(".wasm")) {
      return "https://cdn.jsdelivr.net/npm/stockfish@17.1.0/src/stockfish-17.1-lite-single-03e3232.wasm";
    }
    return path;
  }
};

importScripts(
  "https://cdn.jsdelivr.net/npm/stockfish@17.1.0/src/stockfish-17.1-lite-single-03e3232.js"
);
