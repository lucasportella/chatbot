import Chat from "./components/chat";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-950 text-white h-full">
      <section className="flex flex-col items-center justify-center gap-2 h-full mt-10">
        <h3 className="font-bold text-5xl">Chat with AI</h3>
        <Chat></Chat>
      </section>
    </div>
  );
}
