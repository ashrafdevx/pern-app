import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-black font-sans">
      <main className="flex min-h-screen w-full flex-col items-center justify-between  bg-white dark:bg-black ">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-800 dark:text-zinc-300 sm:text-5xl">
          Social App
        </h1>
      </main>
    </div>
  );
}
