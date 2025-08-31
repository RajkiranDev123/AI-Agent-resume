import fs from "fs"
import pdfParse from "pdf-parse"
import { RecursiveCharacterTextSplitter } from "langchain/text_splitter"
import { MemoryVectorStore } from "langchain/vectorstores/memory"
import { OpenAIEmbeddings } from "@langchain/openai"

//ingestion collect data from source and put in central repo for further processing...
// 1. load pdf
export const loadPdf = async (path: string): Promise<string> => {

    const dataBuffer = fs.readFileSync(path)
    console.log("buffer ==> ", dataBuffer)

    const pdfData = await pdfParse(dataBuffer)

    console.log("pdf data ==> ", pdfData.text)

    return pdfData.text
}

// loadPdf("./data/Rajkiran_Upadhyay_Resume.pdf")

//2. split
export const embedPdf = async () => {
    const text = await loadPdf("./data/Rajkiran_Upadhyay_Resume.pdf")

    const splitter = new RecursiveCharacterTextSplitter({
        chunkSize: 1000,
        chunkOverlap: 100
    })

    console.log("splitter ==> ", splitter)

    const chunks = await splitter.createDocuments([text])

    console.log("docs from splitter ==> ", chunks)


    //generate embedding and store in db

    const vectorStore = await MemoryVectorStore.fromDocuments(chunks, new OpenAIEmbeddings())

    return vectorStore


}
embedPdf()