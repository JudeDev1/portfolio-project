"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      description: "My personal website built with Next.js and Tailwind CSS.",
      image: "/devportfolio.jpg",
      tech: ["Next.js", "Tailwind", "Framer Motion"],
      live: "#",
      github: "#",
    },
    {
      title: "Weather App",
      description: "A weather forecast app using OpenWeather API.",
      image: "/weatherapp.jpg",
      tech: ["React", "API", "CSS"],
      live: "#",
      github: "#",
    },
    {
      title: "Education Website",
      description: "A school website used to check students' admission status",
      image: "/Educationweb.jpg",
      tech: ["Bootstrap", "CSS", "Javascript"],
      live: "#",
      github: "#",
    },
    {
      title: "Blog App",
      description: "Discover latest happenings in your environment",
      image: "/Blog.jpg",
      tech: ["wordpress"],
      live: "#",
      github: "#",

    }
  ];

  return (
    <section className="bg-gray-100 text-gray-800 py-20 px-6 md:px-20">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-blue-600 mb-10">Projects</h2>
        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white shadow-lg rounded-2xl overflow-hidden"
            >
              <Image
                src={p.image}
                alt={p.title}
                width={600}
                height={400}
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-2">{p.title}</h3>
                <p className="text-gray-600 mb-4">{p.description}</p>
                <p className="text-sm text-blue-500 font-semibold mb-4">
                  {p.tech.join(" • ")}
                </p>
                <div className="flex justify-center gap-4">
                  <a
                    href={p.live}
                    target="_blank"
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                  >
                    Live
                  </a>
                  <a
                    href={p.github}
                    target="_blank"
                    className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
