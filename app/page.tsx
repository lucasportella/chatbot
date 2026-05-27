import Chat from "./components/chat";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <section className="flex flex-col items-center justify-center gap-2">
        <h3 className="font-bold">Chat with AI</h3>
        <Chat></Chat>
      </section>
    </div>
  );
}
