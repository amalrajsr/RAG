//LangChain Expression Language (LCEL) chaining the flow
import {
  ChatPromptTemplate,
  HumanMessagePromptTemplate,
  SystemMessagePromptTemplate,
} from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";

const outputParser = new StringOutputParser();
const promptFromMessages = ChatPromptTemplate.fromMessages([
  SystemMessagePromptTemplate.fromTemplate(
    "You are an expert at picking company names."
  ),
  HumanMessagePromptTemplate.fromTemplate(
    "What are three good names for a company that makes {product}?"
  )
]);
export default async function generateName(llm) {
const nameGenerator = promptFromMessages.pipe(llm).pipe(outputParser);
const aiMsg = await nameGenerator.batch([{ product: "flying cars" }, { product: "colorful socks" }]);
console.log(aiMsg);
}