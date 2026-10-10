"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "../../_components/projects-data";
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Building2,
  Code2,
  X,
  ArrowRight,
  CheckCircle2,
  Search,
  Settings,
  Gauge,
} from "lucide-react";
import ConsultationBanner from "../../about/_components/consultation";
import Breadcrumbs from "../../_components/breadcrumbs";

interface FullscreenImage {
  url: string;
  alt: string;
  caption?: string;
}

const ProjectDetailPage: React.FC = () => {
  const params = useParams();
  const router = useRouter();
  const slug = typeof params.slug === "string" ? params.slug : params.slug?.[0];

  const project = PROJECTS.find((p) => p.slug === slug);
  const [fullscreenImage, setFullscreenImage] =
    useState<FullscreenImage | null>(null);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 px-6">
        <div className="text-center max-w-md">
          <div className="mb-6">
            <div className="text-6xl mb-4">
              <Search size={48} />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-3">
              Project Not Found
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Sorry, we couldn&apos;t find the project you&apos;re looking for.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            <ArrowLeft size={18} /> Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  // Get related projects (same industry, different project)
  const relatedProjects = PROJECTS.filter(
    (p) => p.industry === project.industry && p.id !== project.id,
  ).slice(0, 3);

  const closeFullscreen = () => {
    setFullscreenImage(null);
  };

  const InfoRow = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | undefined }) => (
    <div className="bg-slate-900/80 backdrop-blur-md border-x border-white/5 p-4 flex items-center gap-4 group hover:bg-slate-800 transition-colors">
      <div className="text-blue-500 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div>
        <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">
          {label}
        </p>
        <p className="text-white font-medium text-sm leading-tight">{value}</p>
      </div>
    </div>
  );

  const industryLabel = project.industry
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return (
    <div className="bg-white">
      {/* Sticky Header */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors font-medium"
            aria-label="Go back"
          >
            <ArrowLeft size={18} /> Back
          </button>
          <div className="text-sm text-gray-500">{industryLabel}</div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[700px] w-full bg-[#05070a] overflow-hidden flex items-end mb-20">
        {/* 1. Cinematic Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src={project.images[0]?.url}
            alt={project.images[0]?.alt}
            fill
            className="object-cover opacity-60"
            priority
            quality={100}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#05070a] via-transparent to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#05070a]/80 via-transparent to-[#05070a]/80"></div>
        </div>
       

        {/* 2. Technical HUD */}
        <div className="absolute inset-0 z-10 pointer-events-none opacity-30">
          <div className="absolute top-10 left-10 w-32 h-32 border-l border-t border-blue-500/50"></div>
          <div className="absolute top-10 right-10 w-32 h-32 border-r border-t border-blue-500/50"></div>
          <div className="w-full h-[1px] bg-blue-500/20 absolute top-1/2 animate-scan"></div>
        </div>

        {/* 3. Main Content Overlay (label, title, description) */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-6 pb-16">
          <div className="flex flex-col lg:flex-row items-end justify-between gap-8">
            {/* Left Side: Title & Description */}
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-6">
                <span className="h-[2px] w-12 bg-blue-600"></span>
                <span className="text-blue-400 font-mono text-sm tracking-[0.2em] uppercase">
                  Project Case Study / {industryLabel}
                </span>
              </div>

              <h1 className="sectionHeading font-black text-white mb-6 uppercase tracking-tighter italic">
                {project.title}
              </h1>

              <p className="text-base md:text-xl text-slate-300 leading-relaxed border-l-4 border-blue-600 pl-6 bg-slate-900/40 backdrop-blur-md py-4 rounded-r-lg">
                {project.shortDescription}
              </p>
            </div>

            {/* Right Side: Project Specs (desktop only) */}
            <div className="w-full lg:w-80 space-y-[2px] hidden lg:flex flex-col">
              <div className="bg-blue-600 p-3 rounded-t-xl flex justify-between items-center text-white">
                <span className="text-[10px] font-bold uppercase tracking-widest">
                  Project Specs
                </span>
                <Settings size={14} className="animate-spin-slow" />
              </div>

              <InfoRow
                icon={<Building2 size={18} />}
                label="Lead Client"
                value={project.client}
              />
              <InfoRow
                icon={<Calendar size={18} />}
                label="Deployment"
                value={project.duration}
              />
              <InfoRow
                icon={<MapPin size={18} />}
                label="Site Location"
                value={project.location}
              />

              <div className="bg-white/10 backdrop-blur-xl p-4 rounded-b-xl border border-white/10 flex items-center gap-4">
                <div className="p-2 bg-green-500/20 rounded-lg text-green-400">
                  <Gauge size={24} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase font-bold">
                    Performance
                  </p>
                  <p className="text-white font-mono text-lg">99.9% Uptime</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2">
          <span className="text-[10px] text-slate-500 uppercase tracking-widest">
            Project Details
          </span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-blue-600 to-transparent"></div>
        </div>

        <style jsx>{`
          @keyframes scan {
            0% {
              top: 0%;
              opacity: 0;
            }
            50% {
              opacity: 1;
            }
            100% {
              top: 100%;
              opacity: 0;
            }
          }
          .animate-scan {
            animation: scan 8s linear infinite;
          }
        `}</style>
      </section>
      <Breadcrumbs customLabels={project ? { [project.slug]: project.title } : {}} />

      {/* 5. Project Specs Section (mobile only, below hero) */}
      <div className="w-full bg-[#05070a] px-6 lg:hidden py-12">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="bg-blue-600 p-3 rounded-t-xl flex justify-between items-center text-white">
            <span className="text-[10px] font-bold uppercase tracking-widest">
              Project Specs
            </span>
            <Settings size={14} className="animate-spin-slow" />
          </div>

          <InfoRow
            icon={<Building2 size={18} />}
            label="Lead Client"
            value={project.client}
          />
          <InfoRow
            icon={<Calendar size={18} />}
            label="Deployment"
            value={project.duration}
          />
          <InfoRow
            icon={<MapPin size={18} />}
            label="Site Location"
            value={project.location}
          />

          <div className="bg-white/10 backdrop-blur-xl p-4 rounded-b-xl border border-white/10 flex items-center gap-4">
            <div className="p-2 bg-green-500/20 rounded-lg text-green-400">
              <Gauge size={24} />
            </div>
            <div>
              <p className="text-xs text-slate-400 uppercase font-bold">
                Performance
              </p>
              <p className="text-white font-mono text-lg">99.9% Uptime</p>
            </div>
          </div>
        </div>
      </div>

      {/* Challenge & Solution Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Challenge */}
            {project.challenge && (
              <div className="space-y-6">
                <div className="inline-flex items-center gap-3 px-4 py-2 bg-red-50 rounded-lg">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span className="text-sm font-semibold text-red-700">
                    The Challenge
                  </span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                  Overcoming Project Obstacles
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {project.challenge}
                </p>
              </div>
            )}

            {/* Solution */}
            {project.solution && (
              <div className="space-y-6">
                <div className="inline-flex items-center gap-3 px-4 py-2 bg-green-50 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-semibold text-green-700">
                    The Solution
                  </span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                  Our Innovative Approach
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {project.solution}
                </p>
                <h3 className="text-2xl font-bold text-gray-900 mt-8">
                  Key Implementation
                </h3>
                {project.keyImplementation && project.keyImplementation.length > 0 ? (
                  <ul className="text-lg text-gray-600 leading-relaxed list-disc list-inside mt-4 space-y-2">
                    {project.keyImplementation.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Results/Achievements Section */}
      {((project.technologies && project.technologies.length > 0) ||
        (project.tags && project.tags.length > 0) ||
        (project.results && project.results.length > 0)) && (
        <section className="relative py-16 lg:py-24 bg-gradient-to-br from-blue-600 to-blue-800">
          {/* <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div> */}
          <svg
            className="absolute top-0 left-0 w-full"
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
          >
            <polygon fill="white" points="0,0 0,60 1600,0" />
          </svg>

          <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
            {/* Your content */}
          </div>

          {/* Bottom Cut */}
          <svg
            className="absolute bottom-0 left-0 w-full"
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
          >
            <polygon fill="white" points="0,100 1440,40 1440,100" />
          </svg>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            {/* Section Header */}
            <div className="mb-14 text-center lg:text-left">
              <h2 className=" sectionHeading font-bold text-white text-center">
                Implementation & Results
              </h2>
            </div>

            {/* Top Grid (Technologies + Tags) */}
            <div className="grid grid-cols-1 gap-12 mb-16">
              {/* Technologies */}
              {project.technologies && project.technologies.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-6">
                    <Code2 size={22} className="text-white" />
                    <h3 className="text-2xl font-bold text-white">
                      Technologies Used
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {(project.technologies ?? []).map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-4 py-2 bg-white/15 text-white rounded-lg text-sm border border-white/20 hover:bg-white/25 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Results Section */}
            {project.results && project.results.length > 0 && (
              <div>
                <div className="mb-10">
                  <h3 className="text-2xl font-bold text-white">
                    Measurable Impact
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {(project.results ?? []).map((result, idx) => (
                    <div
                      key={idx}
                      className="bg-white/10 backdrop-blur border border-white/20 rounded-xl p-6 text-white hover:bg-white/20 transition-all duration-300"
                    >
                      <CheckCircle2 size={24} className="mb-3 text-green-300" />
                      <p className="text-base leading-relaxed font-medium">
                        {result}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Project Images Gallery */}
      {project.images.length > 1 && (
        <section className="py-16 lg:py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="sectionHeading  mb-2">Project Gallery</h2>
              <p className="text-lg text-gray-600">
                Visual documentation of our work and implementation
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {project.images.map((image) => (
                <div
                  key={image.id}
                  onClick={() => setFullscreenImage(image)}
                  className="group relative h-64 rounded-xl overflow-hidden cursor-pointer bg-gray-200 shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  <Image
                    src={image.url}
                    alt={image.alt}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    quality={85}
                    title="Click To Open"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <div className="text-white">
                      <p className="font-semibold">{image.alt}</p>
                      {image.caption && (
                        <p className="text-sm text-gray-200">{image.caption}</p>
                      )}
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-lg" title="Click Image To Open">
                      <Search size={20} />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Technologies & Tags Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1  gap-12">
            {/* Tags */}
            {project.tags && project.tags.length > 0 && (
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Project Tags
                </h3>
                <div className="flex flex-wrap gap-3">
                  {project.tags.map((tag) => (
                    <span
                      key={tag.id}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium text-sm border border-gray-300 hover:bg-gray-200 transition-colors"
                    >
                      {tag.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="py-16 lg:py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                Related Projects
              </h2>
              <p className="mt-2 text-lg text-gray-600">
                Explore similar projects in the {industryLabel} industry
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProjects.map((relatedProject) => (
                <Link
                  key={relatedProject.id}
                  href={`/projects/${relatedProject.slug}`}
                  className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
                  {/* Image */}
                  <div className="relative h-52 overflow-hidden bg-gray-200">
                    {relatedProject.images[0] && (
                      <Image
                        src={relatedProject.images[0].url}
                        alt={relatedProject.images[0].alt}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                        quality={85}
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h4 className="text-lg font-bold text-gray-900 line-clamp-2 mb-2 group-hover:text-blue-600 transition-colors">
                      {relatedProject.title}
                    </h4>
                    <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                      {relatedProject.shortDescription}
                    </p>
                    <div className="flex items-center gap-2 text-blue-600 font-semibold text-sm">
                      View Project
                      <ArrowRight
                        size={16}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <ConsultationBanner
        title="Ready for Your Next Project?"
        subtitle="Let's discuss how we can help transform your operations with innovative automation solutions."
        backgroundColor={true}
      />

      {/* Fullscreen Image Modal */}
      {fullscreenImage && (
        <div
          className="fixed inset-0 bg-black/95 z-[101] flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={closeFullscreen}
        >
          <button
            className="absolute top-6 right-6 z-50 bg-white/20 hover:bg-white/30 text-white w-12 h-12 rounded-full flex items-center justify-center transition-colors backdrop-blur"
            onClick={closeFullscreen}
            aria-label="Close fullscreen"
          >
            <X size={24} />
          </button>

          <div
            className="relative max-w-5xl max-h-[90vh] w-full aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={fullscreenImage.url}
              alt={fullscreenImage.alt}
              fill
              className="object-contain"
              quality={95}
            />
          </div>

          {fullscreenImage.caption && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent text-white p-6 text-center">
              <p className="text-lg">{fullscreenImage.caption}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ProjectDetailPage;
