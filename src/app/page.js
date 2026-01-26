import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import CreatePost from "../components/CreatePost";
import WhoToFollow from "../components/WhoToFollow";
import HomeClient from "../components/HomeClient";

export default async function Home() {
  const { userId } = await auth();

  // Redirect to sign in if not authenticated
  if (!userId) {
    redirect("/");
  }

  return (
    <div className="grid grid-cols-12 h-screen bg-white dark:bg-black">
      <main className="col-span-8 gap-4 px-4 text-zinc-800 dark:text-zinc-300">
        <HomeClient />
        <CreatePost />
      </main>
      <aside className="col-span-4">
        <WhoToFollow />
      </aside>
    </div>
  );
}
