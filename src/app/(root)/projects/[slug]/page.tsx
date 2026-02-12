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
  TrendingUp,
  X,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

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
            <div className="text-6xl mb-4">🔍</div>
            <h1 className="text-4xl font-bold text-gray-900 mb-3">
              Project Not Found
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Sorry, we couldn't find the project you're looking for.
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

  const industryLabel = project.industry
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return (
    <main className="bg-white">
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
      <section className="bg-gradient-to-br from-blue-50 via-white to-slate-50 pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                  {industryLabel}
                </div>
                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
                  {project.title}
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  {project.shortDescription}
                </p>
              </div>

              {/* Project Meta Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
                {project.client && (
                  <div className="flex items-start gap-3 p-4 bg-white rounded-lg border border-gray-200">
                    <Building2
                      size={20}
                      className="text-blue-600 flex-shrink-0 mt-1"
                    />
                    <div>
                      <p className="text-sm text-gray-500 font-medium">
                        Client
                      </p>
                      <p className="text-gray-900 font-semibold">
                        {project.client}
                      </p>
                    </div>
                  </div>
                )}
                {project.duration && (
                  <div className="flex items-start gap-3 p-4 bg-white rounded-lg border border-gray-200">
                    <Calendar
                      size={20}
                      className="text-blue-600 flex-shrink-0 mt-1"
                    />
                    <div>
                      <p className="text-sm text-gray-500 font-medium">
                        Duration
                      </p>
                      <p className="text-gray-900 font-semibold">
                        {project.duration}
                      </p>
                    </div>
                  </div>
                )}
              </div>
              {project.location && (
                <div className="flex items-start gap-3 p-4 bg-white rounded-lg border border-gray-200">
                  <MapPin
                    size={20}
                    className="text-blue-600 flex-shrink-0 mt-1"
                  />
                  <div>
                    <p className="text-sm text-gray-500 font-medium">
                      Location
                    </p>
                    <p className="text-gray-900 font-semibold">
                      {project.location}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Hero Image */}
            {project.images[0] && (
              <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl group">
                <Image
                  src={project.images[0].url}
                  alt={project.images[0].alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  quality={90}
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
            )}
          </div>
        </div>
      </section>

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
                <p className="text-lg text-gray-600 leading-relaxed">
                  {project.keyImplementation && (
                    <ul className="list-disc list-inside mt-4 space-y-2">
                      {project.keyImplementation.map((point, idx) => (
                        <li key={idx}>{point}</li>
                      ))}
                    </ul>
                  )}
                </p>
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
            <polygon fill="white" points="0,0 0,60 1500,0" />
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
              {project.images.map((image, idx) => (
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
                    <span className="text-lg">🔍</span>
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
      <section className="py-16 lg:py-24 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready for Your Next Project?
          </h2>
          <p className="text-lg text-blue-100 mb-8">
            Let's discuss how we can help transform your operations with
            innovative automation solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:sales@ahengineeringservices.com"
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
            >
              Request Consultation
              <ArrowRight size={18} className="ml-2" />
            </a>
            <a
              href="/projects"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
            >
              View All Projects
            </a>
          </div>
        </div>
      </section>

      {/* Fullscreen Image Modal */}
      {fullscreenImage && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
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
    </main>
  );
};

export default ProjectDetailPage;
