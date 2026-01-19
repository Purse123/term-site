import express from "express";
import fs from "fs";
import path from "path";

const app  = express();
const PORT = 3000 || process.env.PORT; // process is nodeJs global obj

const terminalFile = path.resolve("content/index.txt");
const browserFile = path.resolve("content/index.html");

console.log("Server file loaded");

app.get("/", (req, res) => {
    /**
     *@method user-agent header
     *@breif identifies client browser, operating system and device to server
     *
     *@example 
     * if ua.includes("curl") // it is terminal UI -> plain text
     * otherwise its is sent by browser            -> HTML
     *
     *@sendByTerminal: curl/8.17.0
     * if curl -A "AGENT-NAME/1.0" localhost:3000
     * output:AGENT-NAME/1.0
     *
     *@sendByHTML
     * Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124.0
     * why Mozilla bcz It is old shitty compatibility hacks
     */
    const ua = req.headers["user-agent"] || "";

    if (ua.includes("curl")) {
	let text = fs.readFileSync(terminalFile, "utf8");

	// convert string to ASCI escape
	text = text.replace(/\\x1b/g, "\x1b");
	
	res.set("Content-type", "text/plain; charset=utf-8");
	res.send(text);
    } else {
	const html = fs.readFileSync(browserFile, "utf8");
	res.set("Content-type", "text/html; charset=utf-8");
	res.send(html);
    }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
