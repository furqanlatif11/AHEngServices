"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Project } from "@/types/projects";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ProjectGalleryProps {
  projects: Project[];
}

interface GalleryImage {
  id: string | number;
  url: string;
  alt: string;
  caption?: string;
  projectTitle: string;
}

const ProjectGallery: React.FC<ProjectGalleryProps> = ({ projects }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  const allGalleryImages: GalleryImage[] = projects.flatMap((project) =>
    project.galleryImages.map((img) => ({
      ...img,
      projectTitle: project.title,
    }))
  );

  // ========================
  // FEATURED CAROUSEL AUTOPLAY
  // ========================
  useEffect(() => {
    if (allGalleryImages.length === 0) return;
    const interval = setInterval(() => {
      setFeaturedIndex((prev) => (prev + 1) % allGalleryImages.length);
    }, 5000); // autoplay every 5s
    return () => clearInterval(interval);
  }, [allGalleryImages.length]);

  // Fullscreen viewer
  const openImage = (index: number) => {
    setActiveIndex(index);
    document.body.style.overflow = "hidden";
  };
  const closeImage = () => {
    setActiveIndex(null);
    document.body.style.overflow = "auto";
  };

  // Infinite marquee scroll
  useEffect(() => {
    if (!marqueeRef.current) return;
    const marquee = marqueeRef.current;
    let frame: number;

    const step = () => {
      if (!isPaused) {
        marquee.scrollLeft += 0.5;
        if (marquee.scrollLeft >= marquee.scrollWidth / 2) {
          marquee.scrollLeft = 0;
        }
      }
      frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [isPaused]);

  if (!allGalleryImages.length) return null;

  const marqueeImages = [...allGalleryImages, ...allGalleryImages];

  return (
    <div className="w-full space-y-16">

      {/* ===================== */}
      {/* FEATURED CAROUSEL    */}
      {/* ===================== */}
      <div className="relative h-[550px] w-full overflow-hidden rounded-3xl">
        <AnimatePresence initial={false}>
          <motion.div
            key={featuredIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 rounded-3xl"
          >
            <Image
              src={allGalleryImages[featuredIndex].url}
              alt={allGalleryImages[featuredIndex].alt}
              fill
              className="object-cover rounded-3xl"
              quality={95}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
            <div className="absolute bottom-10 left-10 text-white max-w-xl">
              <h2 className="text-4xl font-bold">
                {allGalleryImages[featuredIndex].projectTitle}
              </h2>
              <p className="text-white/70 mt-2 text-lg">
                {allGalleryImages[featuredIndex].caption ||
                  allGalleryImages[featuredIndex].alt}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Capsule Navigation */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {allGalleryImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setFeaturedIndex(idx)}
              className={`h-2.5 w-8 rounded-full transition-all duration-300 ${
                idx === featuredIndex ? "bg-white" : "bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>

      {/* ===================== */}
      {/* MARQUEE SCROLL IMAGES */}
      {/* ===================== */}
      <div
        ref={marqueeRef}
        className="flex gap-6 overflow-x-hidden whitespace-nowrap py-4 cursor-pointer relative"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {marqueeImages.map((img, i) => (
          <div
            key={`${img.id}-${i}`}
            className="relative w-64 h-40 flex-shrink-0 rounded-xl overflow-hidden group"
            onClick={() => openImage(i % allGalleryImages.length)}
          >
            <Image
              src={img.url}
              alt={img.alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              quality={80}
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex flex-col justify-center items-center text-center px-2">
              <h3 className="text-white font-semibold text-lg">
                {img.projectTitle}
              </h3>
              <p className="text-white/70 text-sm mt-1 line-clamp-2">
                {img.caption || img.alt}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* ===================== */}
      {/* FULLSCREEN VIEWER    */}
      {/* ===================== */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            className="fixed inset-0 z-50 bg-black flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              onClick={closeImage}
              className="absolute top-6 right-6 text-white bg-white/10 hover:bg-white/20 w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-md"
            >
              <X size={22} />
            </button>

            <motion.div
              key={activeIndex}
              initial={{ x: 200, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -200, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="relative w-full h-full max-h-screen"
            >
              <Image
                src={allGalleryImages[activeIndex].url}
                alt={allGalleryImages[activeIndex].alt}
                fill
                className="object-contain"
                quality={95}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectGallery;
