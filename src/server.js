import fs from "node:fs/promises";
import http from "node:http";
import path from "node:path";
import open from "open";

function interpolate(html, data) {
  return html.replace(/\{\{\s*(\w+)\s*\}\}/g, (match, placeholder) => {
    return data[placeholder] || "";
  });
}
function formatNotes(notes) {
  return notes
    .map((note) => {
      return `
    <div class="note">
        <p>${note.content}</p>
        <div class="tags">
        ${note.tags.map((tag) => `<span class="tag">${tag}</span>`)}
        </div>
    </div>
  `;
    })
    .join("\n");
}

function createServer(notes) {
  return http.createServer(async (req, res) => {
    const HTML_PATH = path.join(".", "src", "template.html");
    const template = await fs.readFile(HTML_PATH, "utf-8");
    const html = interpolate(template, { notes: formatNotes(notes) });

    res.writeHead(200, { "content-type": "text/html" });
    res.end(html);
  });
}

export function start(notes, port) {
  const server = createServer(notes);
  const address = `http://localhost:${port}`;
  server.listen(port, () => {
    console.log(`server running on port ${address}`);
    open(address);
  });
}
