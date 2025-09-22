import { MultiFileLoader } from "langchain/document_loaders/fs/multi_file";
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "langchain/text_splitter";

import { MongoClient } from "mongodb";
import { BufferMemory } from "langchain/memory";
import { MongoDBChatMessageHistory } from "@langchain/mongodb";
import readlineSync from "readline-sync";

export const convertDocsToString = (documents) => {
  return documents
    .map((document) => {
      return ` \n${document.pageContent}\n `;
    })
    .join("\n");
};

export const loadDocuments = async () => {
  const loader = new MultiFileLoader(
    [
      "./nano-bots.pdf",
      "./nano-bots-1.pdf",
      "./nano-bots-2.pdf",
      "./nano-bots-3.pdf",
    ],
    {
      ".pdf": (path) => new PDFLoader(path),
    }
  );
  const docs = await loader.load();
  return docs;
};

export const splitDocuments = async (docs) => {
  const splitter = RecursiveCharacterTextSplitter.fromLanguage("js", {
    chunkSize: 650,
    chunkOverlap: 100,
    separators: " ",
  });
  const splitDocs = await splitter.splitDocuments(docs);
  return splitDocs;
};

export const connectWithDb = async () => {
  try {
    const mongoClient = new MongoClient(process.env.MONGO_URI || "", {
      driverInfo: { name: "langchainjs" },
    });
    await mongoClient.connect();
    console.log("Connected to MongoDB");
    const collection = mongoClient.db("langchain").collection("memory");

    // generate a new sessionId string
    const sessionId = readlineSync.question("Enter your name: ");

    const memory = new BufferMemory({
      chatHistory: new MongoDBChatMessageHistory({
        collection,
        sessionId,
      }),
    });
    return memory;
  } catch (error) {
    console.log(error);
    return null;
  }
};

export const connectWithTerminal = async (memory, retrievalChain) => {
  while (true) {
    try {
      const history = await memory.chatHistory.getMessages();
      console.log(`\n Ask a question, or type 'exit' to quit`);
      const question = readlineSync.question("\n> ");
      if (question.toLowerCase() === "exit") break;
      const result = await retrievalChain.invoke({
        question,
        chat_history: history,
      });
      console.log(`\n ${result}`);

      // Save the interaction to memory
      await memory.saveContext({ input: question }, { output: result });
    } catch (error) {
      console.log(error);
      break;
    }
  }
};

export const TEMPLATE_STRING = `You are an experienced researcher, 
expert at interpreting and answering questions based on provided sources.
Using the provided chat history, answer the user's question 
to the best of your ability using the provided context and chat history. 
Be verbose!

<chat_history>
{chat_history}
</chat_history>

<context>
{context}
</context>

Now, answer this question using the above context:

{question}`;
