import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  UserCheck,
  X,
} from 'lucide-react';
import {
  GALLERY_ITEMS,
  IMAGES,
  PARTICIPANT_STORY_PLACEHOLDERS,
  RESULTS_METRICS,
} from '../data/yppData';
import { GalleryItem } from '../types/ypp';
import { InstitutionalPhoto } from '../components/InstitutionalPhoto';

export const ResultsPage: React.FC = () => {
  const [galleryCategory, setGalleryCategory] = useState<string>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const galleryCategories = [
    'All',
    'Programme Launch',
    'Orientation',
    'Professional Development Workshops',
  ];

  const filteredGallery = useMemo(() => {
    if (galleryCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === galleryCategory);
  }, [galleryCategory]);

  const impactAreas = [
    {
      index: '01',
      title: 'Developing Skilled Public Servants',
      text: 'Building a cohort of early-career civil servants grounded in public administration, financial accountability, and digital capability.',
    },
    {
      index: '02',
      title: 'Strengthening Government Institutions',
      text: 'Supporting host directorates and ministries with structured analytical, administrative, and operational assistance.',
    },
    {
      index: '03',
      title: 'Improving Professional Standards',
      text: 'Reinforcing merit-based norms, ethical conduct, and results-oriented work habits across participating public workplaces.',
    },
    {
      index: '04',
      title: 'Encouraging Innovation',
      text: 'Bringing contemporary research methods, data literacy, and collaborative problem-solving to routine public sector challenges.',
    },
    {
      index: '05',
      title: 'Building Future Leadership Capacity',
      text: 'Preparing young South Sudanese graduates to assume greater institutional responsibility over time.',
    },
    {
      index: '06',
      title: 'Supporting Sustainable Public Service Delivery',
      text: 'Establishing a repeatable talent pipeline that strengthens institutional continuity across generations of civil servants.',
    },
  ];

  return (
    <div>
      {/* Page Banner */}
      <section className="bg-[#123B70] py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#F5C400]">
            Home <span aria-hidden="true">/</span> Results &amp; Impact
          </p>
          <h1 className="mt-3 max-w-3xl font-editorial text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Programme Milestones, Results &amp; Activities
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">
            Tracking confirmed programme milestones and institutional progress for the Young Professionals Program. Unverified metrics are transparently marked as &ldquo;Data to be updated&rdquo; until validated by the BIFEPS PMU.
          </p>
        </div>
      </section>

      {/* A. Confirmed Programme Milestone */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-lg border border-[#123B70]/15 bg-[#123B70] text-white">
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-6">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#F5C400]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Confirmed Milestone · Official BIFEPS Achievement</span>
                </div>
                <h2 className="mt-3 font-editorial text-3xl font-bold text-white sm:text-4xl">
                  Young Professionals Program Launched
                </h2>
                <p className="mt-4 text-base leading-relaxed text-white/85">
                  The Young Professionals Program (YPP) has been officially launched as part of BIFEPS efforts to establish a merit-based pipeline of future public service talent in South Sudan, owned by the Government of South Sudan, funded through the World Bank-supported BIFEPS project, and coordinated by MoPS&amp;HRD.
                </p>
                <div className="mt-6 border-t border-white/15 pt-5 text-xs text-white/75">
                  Status: Launched <span aria-hidden="true">·</span> Coordinated by MoPS&amp;HRD under BIFEPS
                </div>
              </div>

              <div className="lg:col-span-6">
                <InstitutionalPhoto
                  src={IMAGES.impactLaunch}
                  alt="Official launch ceremony of the Young Professionals Program"
                  aspectClass="aspect-[16/9] lg:h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. YPP Results Dashboard */}
      <section className="border-y border-[#123B70]/10 bg-[#F2F5F9] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold text-[#123B70]">
                Monitoring &amp; Evaluation <span aria-hidden="true">·</span> Transparent Data Protocol
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-bold text-[#123B70]">
                YPP Results Dashboard
              </h2>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#263445]/75">
              <BarChart3 className="h-4 w-4 text-[#123B70]" aria-hidden="true" />
              <span>Verified figures published exclusively upon BIFEPS PMU validation</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {RESULTS_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="flex flex-col justify-between rounded-md border border-[#123B70]/15 bg-white p-6"
              >
                <div>
                  <p className="text-xs font-medium text-[#263445]/75">
                    {metric.label}
                  </p>
                  <p className="mt-4 font-mono text-xl font-medium tabular-nums text-[#123B70]">
                    {metric.value}
                  </p>
                </div>
                <div className="mt-4 border-t border-[#123B70]/10 pt-3">
                  <div className="mb-2 h-1 w-10 bg-[#F5C400]" aria-hidden="true" />
                  <p className="text-xs leading-relaxed text-[#263445]/70">
                    {metric.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* C. Programme Impact */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#123B70]">
              Intended Contributions <span aria-hidden="true">·</span> Institutional Strengthening
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold text-[#123B70]">
              How YPP Contributes to Public Service Transformation
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {impactAreas.map((area) => (
              <div
                key={area.index}
                className="rounded-md border border-[#123B70]/12 bg-[#F2F5F9] p-6"
              >
                <span className="font-mono text-xs font-medium text-[#123B70]">
                  {area.index}.
                </span>
                <h3 className="mt-2 font-editorial text-xl font-bold text-[#123B70]">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#263445]/85">
                  {area.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D. Young Professionals Stories (Placeholder Profiles) */}
      <section className="border-y border-[#123B70]/10 bg-[#123B70] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#F5C400]">
              Cohort Voices <span aria-hidden="true">·</span> Placeholder Profiles Pending Official Stories
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold text-white">
              Young Professionals Stories
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80">
              Dedicated space for verified participant profiles, training reflections, and institutional contributions. Authentic graduate stories will replace these placeholders once released by the PMU.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PARTICIPANT_STORY_PLACEHOLDERS.map((story) => (
              <div
                key={story.id}
                className="flex flex-col justify-between rounded-md border border-white/15 bg-[#0B274D] p-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#F5C400]">
                    <UserCheck className="h-4 w-4" aria-hidden="true" />
                    <span>{story.profileType}</span>
                  </div>
                  <p className="mt-2 text-xs text-white/70">{story.focusArea}</p>
                  <p className="mt-4 font-editorial text-lg italic leading-relaxed text-white/95">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                </div>
                <p className="mt-6 border-t border-white/15 pt-4 text-xs font-medium text-white/75">
                  {story.attribution}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* E. Events and Activities: Photo Gallery + Events Calendar */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Photo Gallery */}
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold text-[#123B70]">
                Visual Documentation <span aria-hidden="true">·</span> Representative Placeholders
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-bold text-[#123B70]">
                Events &amp; Activities Gallery
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5 rounded-md border border-[#123B70]/12 bg-[#F2F5F9] p-1">
              {galleryCategories.map((cat) => {
                const active = galleryCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setGalleryCategory(cat)}
                    className={`rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#123B70] text-[#F5C400]'
                        : 'text-[#263445] hover:bg-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGallery.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-md border border-[#123B70]/12 bg-[#F2F5F9]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="group block w-full text-left"
                  aria-label={`Inspect photo: ${item.title}`}
                >
                  <div className="overflow-hidden">
                    <InstitutionalPhoto
                      src={item.image}
                      alt={item.alt}
                      aspectClass="aspect-[4/3]"
                      className="group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-medium text-[#123B70]">
                      {item.category} <span aria-hidden="true">·</span> {item.statusNote}
                    </p>
                    <h3 className="mt-1.5 font-editorial text-lg font-bold text-[#123B70]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#263445]/80">
                      {item.caption}
                    </p>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Gallery Photos */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B274D]/85 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
        >
          <div className="w-full max-w-3xl overflow-hidden rounded-lg bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-[#123B70] px-6 py-4 text-white">
              <p className="text-xs font-medium text-[#F5C400]">
                {lightboxItem.category} <span aria-hidden="true">·</span> {lightboxItem.statusNote}
              </p>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="inline-flex h-8 w-8 items-center justify-center rounded text-white hover:bg-white/10"
                aria-label="Close image preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-6">
              <InstitutionalPhoto
                src={lightboxItem.image}
                alt={lightboxItem.alt}
                aspectClass="aspect-[16/9]"
                className="rounded"
              />
              <h3 className="mt-4 font-editorial text-2xl font-bold text-[#123B70]">
                {lightboxItem.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#263445]">
                {lightboxItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
