import Image from "next/image";
import { FaGithub } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

{/* testing git branch workflow */}
export default function Home() {
  return (
    <main className="flex flex-col md:flex-row items-center justify-center min-h-screen px-6 md:px-20 gap-12 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
      
      {/* Left side */}
      <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6 max-w-lg animate-fade-in-up">
        <p className="uppercase tracking-widest text-sm font-semibold">
          ▪Frontend Developer ▪UI Enthusiast ▪Next.js Developer
        </p>
        <h1 className="text-5xl font-bold text-blue-400">Hi, I'm Jude 👋</h1>
        <p className="text-xl text-gray-200">
          Frontend Developer building modern, fast web apps with Next.js.
        </p>
        <p>My layout updated successfully!</p>
        <a
          href="/projects"
          className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 hover:scale-105 transform transition"
        >
          View My Work
        </a>

        {/* --- Social Links Section --- */}
        <div className="flex items-center gap-5 mt-4">
          <a
            href="https://github.com/judedev1"
            target="_blank"
            rel="noopener noreferrer"
            className="text-3xl hover:text-blue-400 transition"
          >
           <FaGithub />
          </a>
          <a
            href="https://linkedin.com/in/jude-nnakaihe-33a3742b7"
            target="_blank"
            rel="noopener noreferrer"
            className="text-3xl hover:text-blue-400 transition"
          >
            <FaLinkedin />
          </a>
          <a
            href="mailto:chibbs713@gmail.com"
            className="text-3xl hover:text-blue-400 transition"
          >
            <MdEmail />
          </a>
        </div>
      </div>

      {/* Right side */}
      <div className="flex justify-center animate-fade-in">
        <Image
          src="/dev.jpg"
          alt="Jude dev"
          width={400}
          height={300}
          className="rounded-full border-4 border-blue-500 shadow-lg"
        />
      </div>
    </main>
  );
}
