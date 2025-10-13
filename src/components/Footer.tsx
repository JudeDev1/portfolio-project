export default function Footer() {
    return (
      <footer className="bg-gray-800 text-white text-center py-6 mt-12">
        <p>© {new Date().getFullYear()} JudeDev. All rights reserved.</p>
        <p className="text-gray-400 mt-2">
          Built with <span className="text-blue-400">Next.js</span> & Tailwind CSS
        </p>
      </footer>
    );
  }
  