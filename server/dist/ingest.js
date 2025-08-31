"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadPdf = void 0;
const fs_1 = __importDefault(require("fs"));
const pdf_parse_1 = __importDefault(require("pdf-parse"));
const loadPdf = async (path) => {
    const dataBuffer = fs_1.default.readFileSync(path);
    const pdfData = await (0, pdf_parse_1.default)(dataBuffer);
    console.log(pdfData.text);
    return pdfData.text;
};
exports.loadPdf = loadPdf;
(0, exports.loadPdf)("./data/Rajkiran_Upadhyay_Resume.pdf");
//# sourceMappingURL=ingest.js.map