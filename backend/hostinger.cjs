// Hostinger's Node.js loader uses require() for the configured entry file.
// Dynamically import the ESM backend so dependencies using top-level await can load.
(async () => {
  try {
    await import("./server.js");
  } catch (error) {
    console.error("Backend startup failed:", error);
    process.exit(1);
  }
})();
