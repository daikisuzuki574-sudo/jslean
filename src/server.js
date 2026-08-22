import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { resolve } from "node:dns";

//CreateServer
const server = http.createServer(async (request, response) => {
  const url = request.url;
  console.log(`[ユーザーからのアクセス検知]: URL =${request.url}`);

  const now = new Date().toLocaleString("ja-JP");
  const logLine = `[${now}] アクセスされました: ${url}\n`;
  const errorLogline = `[${now}] [404 ERROR]存在しないページへのアクセス: ${url}\n`;

  //非同期I/O

  if (url === "/" || url === "home" || url === "/about") {
    try {
      await fs.appendFile("server_log.txt", logLine, "utf8");
    } catch (err) {
      console.error("ログの書き込みに失敗しました（I/Oエラー）:", err);
    }
  } else {
    try {
      await fs.appendFile("server_log.txt", errorLogline, "utf8");
    } catch (err) {
      console.error("エラーログの書き込みに失敗しました:", err);
    }
  }

  try{
    const htmlPath = path.resolve(import.meta.dirname,"../dist/index.html");
    const html = await fs.readFile(htmlPath,"utf8");

    response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    response.end(html);
  }catch(err){
    console.error("ReactのHTMLファイル読み込みに失敗:", err);
    response.writeHead(500, { "Content-Type": "text/html; charset=utf-8" });
    response.end("<h1>500 Internal Server Error (Reactのビルドファイルが見つかりません)</h1>");
  }
});

//PORT

const PORT = 3000;

server.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 サーバーが正常に起動しました！`);
  console.log(`👉 http://localhost:${PORT} にブラウザでアクセスしてね`);
  console.log(`⚠️ 終了するときは ターミナルで Ctrl + C を押してください`);
});
