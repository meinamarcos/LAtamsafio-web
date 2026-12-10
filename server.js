const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;
const DOWNLOAD_URL = process.env.DOWNLOAD_URL || "";
const installerPath = path.join(__dirname, "public", "downloads", "LatamSafio-Setup.exe");

app.use(express.static(path.join(__dirname, "public")));

app.get("/download", (req, res) => {
  if (DOWNLOAD_URL) return res.redirect(302, DOWNLOAD_URL);
  if (!fs.existsSync(installerPath)) {
    return res.status(404).send(`
      <!doctype html><html lang="es"><meta charset="utf-8">
      <meta name="viewport" content="width=device-width,initial-scale=1">
      <title>Descarga no disponible | LatamSafio</title>
      <body style="margin:0;background:#09090f;color:#f5f3ff;font:16px Arial;display:grid;place-items:center;min-height:100vh;text-align:center;padding:24px">
      <main><h1>La descarga todavía no está lista</h1>
      <p>El administrador debe subir <b>LatamSafio-Setup.exe</b> a la carpeta public/downloads o configurar DOWNLOAD_URL en Railway.</p>
      <a style="color:#b69aff" href="/">Volver a LatamSafio</a></main></body></html>
    `);
  }
  res.download(installerPath, "LatamSafio-Setup.exe");
});

app.get("/health", (req, res) => res.status(200).send("ok"));
app.listen(PORT, "0.0.0.0", () => console.log(`LatamSafio Web escuchando en ${PORT}`));
