// import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-white">
          Great Learning Academy
        </h1>

        <p className="mt-4 text-lg text-gray-400">
          Enroll for free courses now!
        </p>

        <button className="mt-6 rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700">
          Enroll now!
        </button>
      </div>
    </main>
  );
}
