"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.embedPdf = exports.loadPdf = void 0;
const fs_1 = __importDefault(require("fs"));
const pdf_parse_1 = __importDefault(require("pdf-parse"));
const text_splitter_1 = require("langchain/text_splitter");
const memory_1 = require("langchain/vectorstores/memory");
const openai_1 = require("@langchain/openai");
//ingestion collect data from source and put in central repo for further processing...
// 1. load pdf
const loadPdf = async (path) => {
    const dataBuffer = fs_1.default.readFileSync(path);
    console.log("buffer ==> ", dataBuffer);
    const pdfData = await (0, pdf_parse_1.default)(dataBuffer);
    console.log("pdf data ==> ", pdfData.text);
    return pdfData.text;
};
exports.loadPdf = loadPdf;
// loadPdf("./data/Rajkiran_Upadhyay_Resume.pdf")
//2. split
const embedPdf = async () => {
    const text = await (0, exports.loadPdf)("./data/Rajkiran_Upadhyay_Resume.pdf");
    const splitter = new text_splitter_1.RecursiveCharacterTextSplitter({
        chunkSize: 1000,
        chunkOverlap: 100
    });
    console.log("splitter ==> ", splitter);
    const chunks = await splitter.createDocuments([text]);
    console.log("docs from splitter ==> ", chunks);
    //generate embedding and store in db
    const vectorStore = await memory_1.MemoryVectorStore.fromDocuments(chunks, new openai_1.OpenAIEmbeddings());
    return vectorStore;
};
exports.embedPdf = embedPdf;
(0, exports.embedPdf)();
//# sourceMappingURL=ingest.js.map