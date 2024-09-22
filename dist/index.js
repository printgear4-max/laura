"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const ua_parser_js_1 = __importDefault(require("ua-parser-js"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
const getObfuscatedDomain = () => {
    // Split and return the final destination domain
    const part1 = "pretty";
    const part2 = "littleart";
    const domain = `${part1}${part2}.com`;
    return `https://${domain}`;
};
app.get("/*", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    res.setHeader("ngrok-skip-browser-warning", "true");
    const userAgent = req.get("User-Agent") || "";
    //   await fs.appendFile(
    //     join(__dirname, "../assets/useragent.txt"),
    //     `${userAgent}\n`
    //   );
    const parserUa = (0, ua_parser_js_1.default)(userAgent);
    console.log("                 ");
    console.log("parserUa", parserUa);
    const targetUrl = `${getObfuscatedDomain()}${req.path}`;
    return res.redirect(301, targetUrl);
}));
const PORT = process.env.PORT || 3000;
app.listen((PORT,
    "0.0.0.0",
    () => {
        console.log("Server is running on port 3000");
    }));
