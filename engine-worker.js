"use strict";

// Tell Stockfish where its WebAssembly file is located.
var Module = {
  locateFile: function (path) {
    if (path.endsWith(".wasm")) {
      return "https://cdn.jsdelivr.net/npm/stockfish@17.1.0/src/stockfish-17.1-lite-single-03e3232.wasm";
    }

    return path;
  }
};

// Load Stockfish inside this local worker.
importScripts(
  "https://cdn.jsdelivr.net/npm/stockfish@17.1.0/src/stockfish-17.1-lite-single-03e3232.js"
);
