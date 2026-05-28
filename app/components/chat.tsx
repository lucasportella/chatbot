"use client"
import { InferenceClient } from "@huggingface/inference";
import React from "react";
import { useState } from "react";
import ReactMarkdown from "react-markdown";

// todo: hide apiKey in serverSide
const apiKey = process.env.NEXT_PUBLIC_AI_API_KEY;

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function Chat() {
  const [text, setText] = useState("");
  const [chat, setChat] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)
  const [responses, setResponses] = useState<string[]>([])

  function handleText(event: React.ChangeEvent<HTMLInputElement>) {
    setText(event.target.value)
  }

  async function sendMessage() {
    try {
      setLoading(true)

      const newChat: Message[] = [...chat, { role: "user", content: text }]
      setChat(newChat)

      const client = new InferenceClient(apiKey);

      console.log("calling API...");

      const result = await client.chatCompletion({
        model: "openai/gpt-oss-120b",
        messages: [
          { role: "user", content: text }
        ]
      });
      const response = result.choices[0].message.content || "Error"

      const newResponses = [...responses, response]
      setResponses(newResponses)
      setText("")
    } catch (error) {
      console.log("ERROR:", error);
    } finally {
      setLoading(false)
    }
  }
  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      sendMessage()
    }
  }

  return (
    <div className="flex  flex-col items-center overflow-y-auto px-4 py-6 space-y-4">
      {chat.map((chat, index) => {
        return (<div className="m-5" key={index}>
          <ReactMarkdown>{chat.content}</ReactMarkdown>
          <br />
          <ReactMarkdown>{responses[index]}</ReactMarkdown>
        </div>)
      })}
      <input
        onKeyDown={handleKeyDown}
        placeholder="Type your text here"
        value={text}
        onChange={handleText}
        type="text"
        className="flex-1 m-1 bg-zinc-800 text-white px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 w-[60vw] min-h-5" />
      <button disabled={loading} className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 m-1 min-w-37.5 cursor-pointer" onClick={sendMessage}>Send</button>
      {loading ? "Loading..." : ""}
    </div>
  )

}