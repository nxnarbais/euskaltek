import http from "node:http";
import { execFileSync, spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { randomUUID } from "node:crypto";
const demo = process.argv.includes("--demo");
const host = "127.0.0.1:48216";
const endpoint = "repos/nxnarbais/euskaltek/contents/src/data/shop.json";
const nonce = randomUUID();
let sample = {
  sha: "test",
  content: readFileSync(
    new URL("../src/data/shop.json", import.meta.url),
  ).toString("base64"),
};
function api(body) {
  if (demo) {
    if (body) sample = { sha: randomUUID(), content: body.content };
    return sample;
  }
  const args = [
    "api",
    endpoint,
    ...(body ? ["-X", "PUT", "--input", "-"] : []),
  ];
  return JSON.parse(
    execFileSync("gh", args, {
      input: JSON.stringify(body),
      timeout: 20000,
      encoding: "utf8",
      stdio: ["pipe", "pipe", "pipe"],
    }),
  );
}
function validDate(value) {
  return (
    typeof value === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value)) &&
    new Date(value).toISOString().slice(0, 10) === value
  );
}
function validate({ news, closures }) {
  if (
    !Array.isArray(news) ||
    !Array.isArray(closures) ||
    news.length > 100 ||
    closures.length > 366 ||
    !closures.every(validDate)
  )
    throw Error();
  const clean = news.map(({ title, body, date }) => {
    if (
      !validDate(date) ||
      typeof title !== "string" ||
      typeof body !== "string" ||
      !title.trim() ||
      !body.trim() ||
      title.length > 120 ||
      body.length > 2000
    )
      throw Error();
    return { date, title: title.trim(), body: body.trim() };
  });
  return {
    closures: [...new Set(closures)].sort(),
    news: clean.sort((a, b) => b.date.localeCompare(a.date)),
  };
}
http
  .createServer(async (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    res.setHeader(
      "Content-Security-Policy",
      "default-src 'self'; frame-ancestors 'none'; script-src 'nonce-" +
        nonce +
        "'; style-src 'unsafe-inline'; base-uri 'none'",
    );
    const send = (code, obj) => {
      res.writeHead(code, { "Content-Type": "application/json" });
      res.end(JSON.stringify(obj));
    };
    if (req.headers.host !== host) return send(403, {});
    try {
      if (req.url === "/" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        return res.end(
          readFileSync(
            new URL("./editor.html", import.meta.url),
            "utf8",
          ).replaceAll("NONCE", nonce),
        );
      }
      if (req.url !== "/data") return send(404, {});
      if (req.method === "GET") {
        const { sha, content } = api();
        return send(200, {
          sha,
          demo,
          ...validate(JSON.parse(Buffer.from(content, "base64").toString())),
        });
      }
      if (
        req.method !== "POST" ||
        req.headers.origin !== "http://" + host ||
        req.headers["x-editor"] !== nonce
      )
        return send(403, {});
      let raw = "";
      req.setEncoding("utf8");
      for await (const part of req) {
        raw += part;
        if (raw.length > 300000) return send(413, {});
      }
      let draft, data;
      try {
        draft = JSON.parse(raw);
        data = validate(draft);
      } catch {
        return send(400, { error: "Vérifiez les dates et les textes." });
      }
      const { sha, content } = api();
      if (sha !== draft.sha)
        return send(409, {
          error:
            "La présentation a changé. Rechargez la page avant de continuer.",
        });
      const encoded = Buffer.from(
        JSON.stringify(data, null, 2) + "\n",
      ).toString("base64");
      if (
        JSON.stringify(data) !==
        JSON.stringify(
          validate(JSON.parse(Buffer.from(content, "base64").toString())),
        )
      ) {
        api({
          branch: "main",
          message: "Mise à jour des actualités et fermetures",
          content: encoded,
          sha,
        });
      }
      send(200, { ok: true });
    } catch {
      send(500, {
        error:
          "Connexion impossible. Vérifiez le réseau et la connexion de GitHub CLI.",
      });
    }
  })
  .listen(48216, "127.0.0.1", () => {
    console.log("http://" + host);
    if (process.platform === "darwin" && !demo)
      spawn("open", ["http://" + host]);
  });
