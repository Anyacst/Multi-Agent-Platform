import { getModel } from "../config/llmModels.js"

export const chatAgent = async (state)=> {
    const llm = await getModel("chat")
    const systemPrompt = "You are an Kahal AI, an intelligent Assistant"
    const response = await llm.invoke([{
        "role":"System",
        "content":systemPrompt
    },{
        "role":"human",
        "content":state.prompt
    }])

    return {
        ...state,
        aiResponse:response.content
    }
}