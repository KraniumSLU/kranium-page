import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white">

      {/* 🔷 HERO / BANNER */}
      <div className="relative w-full h-[300px] md:h-[400px]">
        <Image
          src="/banner.png"
          alt="Kranium Banner"
          fill
          className="object-cover opacity-80"
          priority
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-center px-4">
          
          <Image
            src="/logopage.png"
            alt="Kranium Logo"
            width={80}
            height={80}
            className="mb-4"
          />

          <h1 className="text-3xl md:text-5xl font-bold tracking-wide">
            KRANIUM
          </h1>

          <p className="text-red-500 mt-2 text-lg md:text-xl">
            Automating a Better World
          </p>
        </div>
      </div>

      {/* 🔷 MAIN CONTENT */}
      <main className="flex flex-col items-center justify-center flex-1 px-6 py-16 text-center">

        <h2 className="text-2xl md:text-3xl font-semibold mb-6">
          Intelligent Systems. Real-Time Decisions.
        </h2>

        <p className="max-w-2xl text-gray-400 mb-10">
          Kranium SLU develops advanced solutions in Artificial Intelligence,
          IoT and automation. Our systems transform data into autonomous
          actions, integrating sensors, real-time processing and intelligent
          decision layers.
        </p>

        {/* 🔘 ACTION BUTTONS */}
        <div className="flex flex-col sm:flex-row gap-4">

          <Link
            href="/login"
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-red-600 hover:opacity-90 transition"
          >
            Access System
          </Link>

          <a
            href="https://github.com/KraniumSLU"
            target="_blank"
            className="px-6 py-3 rounded-lg border border-gray-700 hover:bg-gray-900 transition"
          >
            View Projects
          </a>

        </div>
      </main>

      {/* 🔷 FOOTER */}
      <footer className="text-center text-gray-600 text-sm pb-6">
        Secure • Scalable • Intelligent Systems
      </footer>
    </div>
  );
}