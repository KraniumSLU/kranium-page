import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative flex flex-col min-h-screen bg-black text-white overflow-hidden">

  {/* HERO LIMPO */}
  <section className="relative hero-clean grid-background">

    {/* LUZES */}
    <div className="hero-light-blue" />
    <div className="hero-light-red" />

    <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-28">

      {/* LOGO */}
      <svg
        viewBox="0 0 500 260"
        preserveAspectRatio="xMidYMid meet"
        className="neon-title-svg"
      >
        <defs>
          <path
            id="curve-kranium"
            d="M 80 190 A 170 170 0 0 1 420 190"
            fill="transparent"
          />
        </defs>

        <text
          fontSize="48"
          fontWeight="800"
          textAnchor="middle"
        >
          <textPath
            href="#curve-kranium"
            startOffset="50%"
          >
            KRANIUM
          </textPath>
        </text>
      </svg>

      <p className="hero-subtitle">
        Automating a Better World
      </p>

      {/* HEADLINE */}
      <div className="mt-20">

        <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight">
          Intelligent Systems.
          <span className="text-glow-blue">
            {" "}Real-Time Decisions.
          </span>
        </h1>

        <p className="max-w-3xl mx-auto mt-8 text-gray-400 text-base md:text-lg leading-relaxed">
          Kranium SLU develops advanced solutions in Artificial Intelligence,
          IoT and automation. Our systems transform data into autonomous
          actions, integrating sensors, real-time processing and intelligent
          decision layers.
        </p>

      </div>

      {/* BUTTONS */}
      <div className="flex flex-col sm:flex-row gap-5 mt-12">

        <Link
          href="/login"
          className="
            btn-primary
            px-8
            py-3
            rounded-xl
            font-medium
            tracking-wide
          "
        >
          Access System
        </Link>

        <a
          href="https://github.com/KraniumSLU"
          target="_blank"
          rel="noopener noreferrer"
          className="
            px-8
            py-3
            rounded-xl
            border
            border-gray-700
            bg-black/20
            backdrop-blur-sm
            hover:bg-gray-900/50
            transition-all
            duration-300
          "
        >
          View Projects
        </a>

      </div>

    </div>

  </section>

  {/* BANNER SECTION */}
  <section className="relative w-full h-[420px] md:h-[560px] overflow-hidden">

    <Image
      src="/banner1.png"
      alt="Kranium Banner"
      fill
      priority
      className="
        object-cover
        object-center
        opacity-70
      "
    />

    {/* OVERLAY */}
    <div className="absolute inset-0 bg-black/35" />

    {/* FADE SUPERIOR */}
    <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black to-transparent" />

    {/* FADE INFERIOR */}
    <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent" />

  </section>

  {/* FOOTER */}
  <footer className="relative z-10 border-t border-white/5 py-6 bg-black">

    <div className="text-center text-gray-600 text-sm tracking-wide">
      Secure • Scalable • Intelligent Systems
    </div>

  </footer>

</div>
  );
}