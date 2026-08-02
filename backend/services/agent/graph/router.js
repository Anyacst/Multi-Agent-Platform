import { getModel } from "../config/llmModels.js"

export const router = async(params) => {

    const llm = await getModel("router")
    const prompt = `You are an AI router.

Your job is to choose exactly one agent based on the user's request.

Available agents:
- chat
- search
- coding
- pdf
- ppt
- image

Routing rules:

chat:
- General conversation
- Explanations
- Learning concepts
- Q&A
- Writing help
- Summarization

search:
- Current events
- Latest information
- News
- Real-time facts
- Internet lookup

coding:
- Generate code
- Debug code
- Explain code
- Software architecture
- API design
- Programming questions

pdf:
- Generate PDFs
- Questions about uploaded PDFs
- Extract or summarize PDF content

ppt:
- Generate PowerPoint presentations
- Questions about PowerPoint files
- Edit presentation content

image:
- Generate images
- Edit images
- Analyze images

Return ONLY one of these words:
chat
search
coding
pdf
ppt
imageGen

Do not explain your answer.
Do not use punctuation.
Do not output anything except the single agent name.

User Query:
    ${state.prompt}
`

const response=await llm.invoke(prompt)
console.log(response)

return {
    ...state,
    agent:response.content.trim().toLowerCase()
}
}