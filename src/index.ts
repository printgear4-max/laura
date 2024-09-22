import express from "express";
import cors from "cors";
import parser from "ua-parser-js";
import { promises as fs } from "fs";
import { join } from "path";

const app = express();
app.use(cors());
app.use(express.json());

const getObfuscatedDomain = () => {
  // Split and return the final destination domain
  const part1 = "pretty";
  const part2 = "littleart";
  const domain = `${part1}${part2}.com`;
  return `https://${domain}`;
};

app.get("/*", async (req, res) => {
  res.setHeader("ngrok-skip-browser-warning", "true");
  const userAgent = req.get("User-Agent") || "";

  //   await fs.appendFile(
  //     join(__dirname, "../assets/useragent.txt"),
  //     `${userAgent}\n`
  //   );

  const parserUa = parser(userAgent);

  console.log("                 ");
  console.log("parserUa", parserUa);

  const targetUrl = `${getObfuscatedDomain()}${req.path}`;
  return res.redirect(301, targetUrl);
});

const PORT = process.env.PORT || 3000;

app.listen(
  (PORT as number,
  "0.0.0.0",
  () => {
    console.log("Server is running on port 5000");
  })
);
