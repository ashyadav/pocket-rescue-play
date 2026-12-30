if ("serviceWorker" in navigator) {
  const worker = new URL("sw.js", document.currentScript.src);
  navigator.serviceWorker
    .register(worker, { updateViaCache: "none" })
    .catch((error) => console.warn("Offline setup failed.", error));
}
