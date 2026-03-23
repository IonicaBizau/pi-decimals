"use strict";

// Thanks
// https://www.angio.net/pi/digits/pi1000000.txt

const fs = require("fs");
const path = require("path");

const piJsonPath = path.join(__dirname, "pi.json");

// If pi.json doesn't exist (e.g. postinstall was blocked by bun or pnpm),
// generate it on first require from pi.txt
if (!fs.existsSync(piJsonPath)) {
    const piTxt = fs.readFileSync(path.join(__dirname, "pi.txt"), "utf8");
    fs.writeFileSync(piJsonPath, JSON.stringify(
        piTxt.trim().slice(2).split("").map(Number)
    ));
}

exports.decimals = require("./pi")
exports.txt_path = `${__dirname}/pi.txt`
