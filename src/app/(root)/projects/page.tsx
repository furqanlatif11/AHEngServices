"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import { PROJECTS } from "../_components/projects-data";
import ProjectCard from "../_components/project-card";
import ProjectGallery from "../_components/project-gallery";
import FilterBar from "../_components/filter-bar";
import { ArrowRight } from "lucide-react";

const ProjectsPage: React.FC = () => {
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<string>("featured");
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const allTags = useMemo(() => {
    const s = new Set<string>();
    PROJECTS.forEach((p) => p.tags.forEach((t) => s.add(t.name)));
    return Array.from(s);
  }, []);

  const filteredProjects = useMemo(() => {
    let list = PROJECTS.slice();

    if (selectedIndustries.length > 0) {
      list = list.filter((p) => selectedIndustries.includes(p.industry));
    }

    if (selectedTags.length > 0) {
      list = list.filter((p) =>
        selectedTags.every((t) => p.tags.map((x) => x.name).includes(t)),
      );
    }

    if (searchTerm.trim().length > 0) {
      const sTerm = searchTerm.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(sTerm) ||
          p.shortDescription.toLowerCase().includes(sTerm) ||
          (p.client || "").toLowerCase().includes(sTerm),
      );
    }

    if (sortBy === "newest") {
      list.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
    } else if (sortBy === "oldest") {
      list.sort((a, b) => (a.createdAt > b.createdAt ? 1 : -1));
    } else if (sortBy === "featured") {
      list.sort((a, b) =>
        a.featured === b.featured ? 0 : a.featured ? -1 : 1,
      );
    }

    return list;
  }, [selectedIndustries, selectedTags, searchTerm, sortBy]);

  // Get featured projects for the gallery
  const featuredProjects = useMemo(() => {
    return PROJECTS.filter((project) => project.featured);
  }, []);

  // Autoplay carousel using React state instead of an inline script
  useEffect(() => {
    if (featuredProjects.length === 0) return;
    const id = setInterval(() => {
      if (!isPaused) setActiveIndex((prev) => (prev + 1) % featuredProjects.length);
    }, 5000);
    return () => clearInterval(id);
  }, [featuredProjects.length, isPaused]);

  return (
    <main className="bg-white">
      {/* Hero - Big visual, trust badges, quick CTAs */}
      <section
        className="relative w-full h-screen bg-gradient-to-b from-sky-50 via-white to-slate-50 overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* ================= HERO CAROUSEL ================= */}
        <div className="absolute inset-0 w-full h-full">
          {featuredProjects.map((project, index) => (
            <div
              key={project.id}
              role="img"
              aria-label={project.title}
              className={`carousel-slide absolute inset-0 transition-opacity duration-700 ease-in-out ${
                index === activeIndex ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <img
                src={project.images[0]?.url || "/assets/images/placeholder.jpg"}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-1000 scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              {/* Active Project Title & Description */}
              {index === activeIndex && (
                <div className="absolute bottom-32 left-1/2 transform -translate-x-1/2 text-center max-w-3xl px-6 sm:px-12">
                  <h2 className="text-4xl sm:text-5xl font-bold text-white mb-3">
                    {project.title}
                  </h2>
                  <p className="text-lg sm:text-xl text-white/80">
                    {project.description || project.images[0]?.alt}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* ================= THUMBNAIL NAVIGATION ================= */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-3 z-20 overflow-x-auto px-4 sm:px-0 scrollbar-hide items-center">
          {featuredProjects.map((project, idx) => (
            <button
              key={project.id}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show ${project.title}`}
              className={`thumbnail-slide flex items-center justify-center flex-shrink-0 w-20 h-12 sm:w-28 sm:h-16 rounded-lg border-2 transition-all duration-200 focus:outline-none ${
                idx === activeIndex ? "border-white shadow-lg ring-2 ring-white/40" : "border-transparent"
              }`}
            >
              <div className="w-full h-full p-1 bg-transparent flex items-center justify-center">
                <img
                  src={project.images[0]?.url || "/assets/images/placeholder.jpg"}
                  alt={project.title}
                  className="w-full h-full object-cover rounded-md"
                />
              </div>
            </button>
          ))}
        </div>


        {/* ================= PROJECT STATS OVERLAY ================= */}
        <div className="absolute top-10 right-10 flex flex-col gap-4 z-10">
          <div className="bg-white/20 backdrop-blur px-5 py-3 rounded-xl shadow-lg text-white">
            <div className="text-3xl font-bold">{PROJECTS.length}+</div>
            <div className="text-sm">Projects Completed</div>
          </div>
          <div className="bg-white/20 backdrop-blur px-5 py-3 rounded-xl shadow-lg text-white">
            <div className="text-3xl font-bold">15+</div>
            <div className="text-sm">Industries Served</div>
          </div>
          <div className="bg-white/20 backdrop-blur px-5 py-3 rounded-xl shadow-lg text-white">
            <div className="text-3xl font-bold">$50M+</div>
            <div className="text-sm">Client Savings</div>
          </div>
        </div>

        <style jsx>{`
          .scrollbar-hide::-webkit-scrollbar { display: none; }
          .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        `}</style>
      </section>

      {/* Showcase Gallery - mobile friendly */}
      {featuredProjects.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 lg:px-8 -mt-12">
          <div className="">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold">Project Showcase</h3>
                <p className="text-sm text-gray-500">
                  A visual journey through our most impactful projects
                </p>
              </div>
              <div className="text-sm text-sky-600 font-semibold">
                View selected case studies
              </div>
            </div>
            <ProjectGallery projects={featuredProjects} />
          </div>
        </section>
      )}

      {/* Filters + Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:items-center lg:justify-between gap-6 mb-6">
          <div>
            <h2 className="text-3xl font-extrabold">All Projects</h2>
            <p className="text-gray-600 mt-1">
              Explore our portfolio with filters to find work relevant to your
              industry.
            </p>
          </div>

          <div className="w-full ">
            <FilterBar
              selectedIndustries={selectedIndustries}
              onToggleIndustry={(id) =>
                setSelectedIndustries((prev) =>
                  prev.includes(id)
                    ? prev.filter((x) => x !== id)
                    : [...prev, id],
                )
              }
              allTags={allTags}
              selectedTags={selectedTags}
              onToggleTag={(tag) =>
                setSelectedTags((prev) =>
                  prev.includes(tag)
                    ? prev.filter((t) => t !== tag)
                    : [...prev, tag],
                )
              }
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              sortBy={sortBy}
              onSortChange={setSortBy}
            />
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>

            <div className="mt-8 text-center text-gray-600">
              Showing{" "}
              <span className="font-semibold text-gray-900">
                {filteredProjects.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-gray-900">
                {PROJECTS.length}
              </span>{" "}
              projects{" "}
              {selectedIndustries.length > 0 && (
                <span>in selected categories</span>
              )}
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl">🔍</div>
            <h3 className="text-2xl font-bold mt-4">No Projects Found</h3>
            <p className="text-gray-600 mt-2">
              We don't have any projects in this category yet. Try another
              filter or view all projects.
            </p>
            <button
              onClick={() => {
                setSelectedIndustries([]);
                setSelectedTags([]);
                setSearchTerm("");
              }}
              className="mt-6 inline-flex items-center gap-2 px-5 py-3 bg-sky-600 text-white rounded-lg"
            >
              View All Projects <ArrowRight size={16} />
            </button>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-sky-600 to-sky-800 py-16">
        <div className="max-w-4xl mx-auto px-6 text-center text-white">
          <h3 className="text-3xl font-extrabold">
            Ready to build something impactful?
          </h3>
          <p className="mt-4 text-lg text-sky-100">
            Discuss your project with our experts and get a tailored solution
            that delivers measurable results.
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <a
              href="mailto:sales@ahengineeringservices.com"
              className="inline-flex items-center gap-2 bg-white text-sky-700 px-6 py-3 rounded-lg font-semibold"
            >
              Request Consultation
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 border border-white text-white px-6 py-3 rounded-lg"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProjectsPage;
