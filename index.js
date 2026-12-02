const express = require("express");

const app = express();
const port = Number(process.env.PORT || 8080);

app.get("/", (_req, res) => {
  res.type("text/plain").send("Hello from Adios Express");
});

app.get("/healthz", (_req, res) => {
  res.json({ ok: true });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Express listening on ${port}`);
});
