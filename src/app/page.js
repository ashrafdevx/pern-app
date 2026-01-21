"use client";
import { useUser } from "@clerk/nextjs";
import CreatePost from "../components/CreatePost";
import WhoToFollow from "../components/WhoToFollow";

export default function Home() {
  const { user } = useUser();
  if (!user) return null;

  return (
    <div className="grid grid-cols-12 h-screen bg-white dark:bg-black">
      <main className="col-span-8 gap-4 px-4 text-zinc-800 dark:text-zinc-300">
        <CreatePost />
      </main>
      <aside className="col-span-4">
        <WhoToFollow />
      </aside>
    </div>
  );
}
