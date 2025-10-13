"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="bg-gray-100 text-gray-800 py-20 px-6 md:px-20">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto text-center"
      >
        <h2 className="font-bold text-3xl md:text-4xl mb-6 text-blue-600">
          About Me
        </h2>
        <p className="text-lg leading-relaxed text-gray-600">
          I'm Jude, a passionate <span className="font-semibold">Frontend Developer </span> 
          with a background in Agricultural Engineering and hands-on experience building 
          modern web applications using <span className="font-semibold">Next.js </span>,  
          <span className="font-semibold">React </span>, and 
          <span className="font-semibold">Tailwind CSS</span> . 
          I love transforming ideas into clean, functional, and visually appealing experiences.
        </p>
      </motion.div>
    </section>
  );
}
