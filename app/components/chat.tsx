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

  // async function sendMessage() {
  //   try {
  //     const client = new InferenceClient(apiKey)
  //     console.log(client);
  //     console.log('aaaaaaa');
  //     setLoading(true)
  //     const result = await client.textGeneration({
  //       inputs: text
  //     })
  //     setLoading(false)
  //     console.log('bbbb');
  //   }
  //   catch (error) {
  //     if (error instanceof InferenceClientProviderApiError) {
  //       // Handle API errors (e.g., rate limits, authentication issues)
  //       console.error("Provider API Error:", error.message);
  //       console.error("HTTP Request details:", error.request);
  //       console.error("HTTP Response details:", error.response);
  //       if (error instanceof InferenceClientHubApiError) {
  //         // Handle API errors (e.g., rate limits, authentication issues)
  //         console.error("Hub API Error:", error.message);
  //         console.error("HTTP Request details:", error.request);
  //         console.error("HTTP Response details:", error.response);
  //       } else if (error instanceof InferenceClientProviderOutputError) {
  //         // Handle malformed responses from providers
  //         console.error("Provider Output Error:", error.message);
  //       } else if (error instanceof InferenceClientInputError) {
  //         // Handle invalid input parameters
  //         console.error("Input Error:", error.message);
  //       } else {
  //         // Handle unexpected errors
  //         console.error("Unexpected error:", error);
  //       }
  //     }
  //   }
  // }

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
      console.log("bbbb");
      console.log(result);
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
    <div className="">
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
        className="flex text-center bg-gray-500 rounded-2xl w-3xl h-15" />
      <button disabled={loading} className=" cursor-pointer float-right m-5 px-5 py-3 bg-amber-50 color text-black rounded" onClick={sendMessage}>Send</button>
      {loading ? "Loading..." : ""}
    </div>
  )

}