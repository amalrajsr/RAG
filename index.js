
import {llm} from "./config.js";
import  generateName  from "./lcel.js";

// const prompt = ChatPromptTemplate.fromTemplate(
//   `What are three good names for a company that makes {product}?`
// );
// const formattedMessages = await prompt.formatMessages({
//   product: "colorful socks",
// });

// const aiMsg = await llm.invoke(formattedMessages);
// const aiMsg = await llm.invoke([
//   [
//     "system",
//     "You are a helpful assistant that translates English to Spanish. Translate the user sentence.",
//   ],
//   ["human", "I love programming."],
// ]);

generateName(llm);
