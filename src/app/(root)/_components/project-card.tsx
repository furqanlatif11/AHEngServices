"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Project } from "@/types/projects";
import { ArrowRight, Zap } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <Link href={`/projects/${project.slug}`} className="block h-full">
      <article className="group flex flex-col h-full rounded-2xl border border-gray-200 bg-white overflow-hidden transition-all duration-500 hover:shadow-xl hover:-translate-y-1">
        
        {/* Image */}
        <div className="relative h-56 lg:h-64 overflow-hidden">
          <Image
            src={project.images[0]?.url || "/assets/images/placeholder.jpg"}
            alt={project.images[0]?.alt || project.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-all duration-500" />

          {project.featured && (
            <div className="absolute top-4 right-4 backdrop-blur-md bg-white/80 text-gray-900 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 shadow-sm">
              <Zap size={14} className="text-primaryBlue" />
              Featured
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 p-6">
          
          {/* Top Content */}
          <div>
            <span className="inline-block text-xs font-semibold tracking-wide uppercase text-primaryBlue mb-3">
              {project.industry
                .split("-")
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join(" ")}
            </span>

            <h3 className="text-xl font-semibold text-gray-900 leading-snug group-hover:text-primaryBlue transition-colors duration-300">
              {project.title}
            </h3>

            <p className="mt-3 text-sm text-gray-600 leading-relaxed line-clamp-3">
              {project.shortDescription}
            </p>
          </div>

          {/* Footer pushed to bottom */}
          <div className="mt-auto pt-6 border-t border-gray-100 flex items-center justify-between">
            <span className="text-sm text-gray-500 font-medium">
              {project.client}
            </span>

            <div className="flex items-center gap-2 text-primaryBlue font-medium text-sm">
              View Project
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
};

export default ProjectCard;
