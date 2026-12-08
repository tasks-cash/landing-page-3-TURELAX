"use client";

import { motion } from "framer-motion";
import Image from "next/image";

type ProjectCardProps = {
  title: string;
  category: string;
  image: string;
  heightClassName?: string;
};

export default function ProjectCard({
  title,
  category,
  image,
  heightClassName = "h-72"
}: ProjectCardProps) {
  return (
    <motion.article
      className={`group relative overflow-hidden rounded-2xl border border-[#253654] ${heightClassName}`}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35 }}
    >
      {/* IMAGE */}
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={title}
          width={800}
          height={600}
          className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
        />
      </div>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/40" />

      {/* GRADIENT */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-300" />

      {/* TEXT */}
      <div className="relative flex h-full items-end p-6">
        <div className="translate-y-4 group-hover:translate-y-0 transition duration-300">
          <p className="text-xs uppercase tracking-[0.25em] text-[#d4af37]">
            {category}
          </p>

          <h3 className="mt-2 text-2xl font-semibold text-white">
            {title}
          </h3>

          <p className="mt-2 text-sm text-gray-300 opacity-0 group-hover:opacity-100 transition duration-300">
            View Project
          </p>
        </div>
      </div>
    </motion.article>
  );
}