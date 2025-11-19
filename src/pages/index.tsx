import { useState } from "react";
import Head from "next/head";
import dynamic from "next/dynamic";

// Dynamically import Three.js component with SSR disabled
const ThreeBackground = dynamic(() => import("@/components/ThreeBackground"), {
  ssr: false,
});

export default function Home() {
  const [showToast, setShowToast] = useState(false);

  const copyToClipboard = () => {
    const email = "contact@rakibur.dev";
    navigator.clipboard.writeText(email).then(() => {
      setShowToast(true);
      setTimeout(() => {
        setShowToast(false);
      }, 3000);
    });
  };

  return (
    <>
      <Head>
        <title>Md. Rakibur Rahman | Senior Software Engineer</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>

      {/* 3D Background Container */}
      <ThreeBackground />

      {/* Main Content */}
      <main className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 pb-10">
        {/* Navigation (Simple) */}
        <nav className="fixed top-0 w-full z-50 p-4 glass-card border-b-0 rounded-none">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="text-xl font-bold tracking-wider text-blue-400">
              MRR<span className="text-white">.DEV</span>
            </div>
            <div className="flex gap-4 text-sm md:text-base">
              <a href="#about" className="hover:text-blue-400 transition-colors">
                About
              </a>
              <a href="#stack" className="hover:text-blue-400 transition-colors">
                Stack
              </a>
              <a href="#contact" className="hover:text-blue-400 transition-colors">
                Contact
              </a>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="w-full max-w-4xl text-center mb-20 mt-10">
          <div className="fade-in-up">
            <div className="inline-block px-4 py-1 mb-4 border border-blue-500/30 rounded-full bg-blue-500/10 text-blue-300 text-sm font-semibold tracking-wide">
              OPEN TO OPPORTUNITIES
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-gray-400">
              Md. Rakibur Rahman
            </h1>
            <h2 className="text-2xl md:text-3xl text-blue-400 font-semibold mb-6">
              Senior Software Engineer
            </h2>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
              Specializing in <span className="text-white font-bold">Flutter, Android, iOS</span>, and scalable
              Backends.
              <br />
              <span className="italic text-gray-400">&quot;Obsessed - What&apos;s next?&quot;</span>
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#contact"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all hover:shadow-[0_0_20px_rgba(37,99,235,0.5)]"
              >
                Let&apos;s Connect
              </a>
              <button
                onClick={copyToClipboard}
                className="glass-card px-8 py-3 rounded-lg font-semibold hover:bg-white/10 flex items-center gap-2"
              >
                <i className="fa-regular fa-copy"></i> Copy Email
              </button>
            </div>
          </div>
        </section>

        {/* Stats / Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mb-20 fade-in-up delay-100">
          <div className="glass-card p-6 rounded-xl text-center">
            <div className="text-3xl text-blue-400 mb-2">
              <i className="fa-solid fa-map-pin"></i>
            </div>
            <h3 className="text-lg font-bold">Location</h3>
            <p className="text-gray-400">Dhaka, Bangladesh</p>
          </div>
          <div className="glass-card p-6 rounded-xl text-center">
            <div className="text-3xl text-purple-400 mb-2">
              <i className="fa-solid fa-users"></i>
            </div>
            <h3 className="text-lg font-bold">Network</h3>
            <p className="text-gray-400">1,000+ Followers</p>
          </div>
          <div className="glass-card p-6 rounded-xl text-center">
            <div className="text-3xl text-emerald-400 mb-2">
              <i className="fa-solid fa-code"></i>
            </div>
            <h3 className="text-lg font-bold">Focus</h3>
            <p className="text-gray-400">Mobile & Web Arch.</p>
          </div>
        </div>

        {/* Tech Stack Section */}
        <section id="stack" className="w-full max-w-5xl mb-20 fade-in-up delay-200">
          <h2 className="text-3xl font-bold mb-8 border-l-4 border-blue-500 pl-4">
            Technical Arsenal
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mobile Stack */}
            <div className="glass-card p-8 rounded-xl">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <i className="fa-brands fa-android text-green-400"></i> Mobile Development
              </h3>
              <div className="flex flex-wrap gap-3">
                <span className="tech-pill px-4 py-2 bg-gray-800 rounded-full border border-gray-700 text-sm">
                  Flutter
                </span>
                <span className="tech-pill px-4 py-2 bg-gray-800 rounded-full border border-gray-700 text-sm">
                  Dart
                </span>
                <span className="tech-pill px-4 py-2 bg-gray-800 rounded-full border border-gray-700 text-sm">
                  Android Native
                </span>
                <span className="tech-pill px-4 py-2 bg-gray-800 rounded-full border border-gray-700 text-sm">
                  iOS
                </span>
              </div>
            </div>

            {/* Backend/Web Stack */}
            <div className="glass-card p-8 rounded-xl">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <i className="fa-brands fa-node text-green-500"></i> Backend & Web
              </h3>
              <div className="flex flex-wrap gap-3">
                <span className="tech-pill px-4 py-2 bg-gray-800 rounded-full border border-gray-700 text-sm">
                  Node JS
                </span>
                <span className="tech-pill px-4 py-2 bg-gray-800 rounded-full border border-gray-700 text-sm">
                  Express JS
                </span>
                <span className="tech-pill px-4 py-2 bg-gray-800 rounded-full border border-gray-700 text-sm">
                  Next JS
                </span>
                <span className="tech-pill px-4 py-2 bg-gray-800 rounded-full border border-gray-700 text-sm">
                  REST API
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Experience & Education */}
        <section className="w-full max-w-5xl mb-20 fade-in-up delay-300">
          <h2 className="text-3xl font-bold mb-8 border-l-4 border-purple-500 pl-4">
            Journey & Education
          </h2>

          <div className="space-y-6">
            {/* Edu 1 */}
            <div className="glass-card p-6 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center">
              <div>
                <h3 className="text-xl font-bold text-white">ACS Future School</h3>
                <p className="text-gray-400">Education/Affiliation</p>
              </div>
              <div className="mt-2 md:mt-0 px-3 py-1 bg-blue-900/30 text-blue-300 text-xs rounded uppercase tracking-wider">
                Education
              </div>
            </div>

            {/* Edu 2 */}
            <div className="glass-card p-6 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center">
              <div>
                <h3 className="text-xl font-bold text-white">Dhaka International University</h3>
                <p className="text-gray-400">University Degree</p>
              </div>
              <div className="mt-2 md:mt-0 px-3 py-1 bg-blue-900/30 text-blue-300 text-xs rounded uppercase tracking-wider">
                Alumni
              </div>
            </div>

            {/* Work */}
            <div className="glass-card p-6 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center border-l-4 border-blue-500">
              <div>
                <h3 className="text-xl font-bold text-white">Edgefly Academy</h3>
                <p className="text-gray-400">Professional Experience</p>
              </div>
              <div className="mt-2 md:mt-0 px-3 py-1 bg-emerald-900/30 text-emerald-300 text-xs rounded uppercase tracking-wider">
                Experience
              </div>
            </div>
          </div>
        </section>

        {/* Footer / Contact */}
        <section id="contact" className="w-full max-w-3xl text-center py-10 glass-card rounded-2xl fade-in-up">
          <h2 className="text-3xl font-bold mb-4">Ready to build the next big thing?</h2>
          <p className="text-gray-400 mb-8">
            I&apos;m currently open to discussing new projects and opportunities.
          </p>

          <div className="flex justify-center gap-6 text-3xl">
            <a href="#" className="hover:text-blue-500 transition-transform hover:scale-110">
              <i className="fa-brands fa-linkedin"></i>
            </a>
            <a href="#" className="hover:text-gray-400 transition-transform hover:scale-110">
              <i className="fa-brands fa-github"></i>
            </a>
            <a
              href="mailto:hello@example.com"
              className="hover:text-red-500 transition-transform hover:scale-110"
            >
              <i className="fa-solid fa-envelope"></i>
            </a>
          </div>

          <footer className="mt-10 text-gray-500 text-sm">
            &copy; 2024 Md. Rakibur Rahman. Crafted with Three.js & Tailwind.
          </footer>
        </section>
      </main>

      {/* Notification Toast */}
      <div
        id="toast"
        className={`fixed bottom-5 right-5 bg-green-600 text-white px-6 py-3 rounded-lg shadow-xl transform transition-transform duration-300 z-50 ${showToast ? "translate-y-0" : "translate-y-20"
          }`}
      >
        <i className="fa-solid fa-check mr-2"></i> Email copied to clipboard!
      </div>
    </>
  );
}
