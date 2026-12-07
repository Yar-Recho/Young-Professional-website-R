import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  Compass,
  Users,
} from 'lucide-react';
import {
  BRAND_MESSAGE,
  IMAGES,
  KEY_FEATURES,
  NEWS_UPDATES,
  WHY_YPP_MATTERS,
  YPP_GLANCE_ITEMS,
} from '../data/yppData';
import { NewsItem, PageId } from '../types/ypp';
import { InstitutionalPhoto } from '../components/InstitutionalPhoto';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onSelectArticle: (article: NewsItem) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectArticle,
}) => {
  const [selectedUpdateFilter, setSelectedUpdateFilter] = useState<string>('All');

  const updateCategories = [
    'All',
    'Programme Announcements',
    'Training Activities',
    'Professional Development Events',
    'Participant Achievements',
  ];

  const filteredUpdates =
    selectedUpdateFilter === 'All'
      ? NEWS_UPDATES
      : NEWS_UPDATES.filter((item) => item.category === selectedUpdateFilter);

  const featureIcons = [
    <Award key="award" className="h-5 w-5 text-[#123B70]" aria-hidden="true" />,
    <BookOpen key="book" className="h-5 w-5 text-[#123B70]" aria-hidden="true" />,
    <Users key="users" className="h-5 w-5 text-[#123B70]" aria-hidden="true" />,
    <Briefcase key="brief" className="h-5 w-5 text-[#123B70]" aria-hidden="true" />,
  ];

  return (
    <div>
      {/* B. Institutional Two-Column Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#123B70] via-[#123B70] to-[#0B274D] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Hero Copy & Actions */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-wider text-[#F5C400]">
                {BRAND_MESSAGE}
              </p>
              <div className="mt-4">
                <img
                  src={IMAGES.emblem}
                  alt="Service Without Fear or Favour official emblem"
                  referrerPolicy="no-referrer"
                  className="h-16 w-auto rounded border border-[#F5C400]/70 bg-white p-0.5 shadow-sm"
                />
              </div>
              <h1 className="mt-3 font-editorial text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
                Young Professionals Programme
              </h1>
              <div className="mt-5 h-1 w-16 bg-[#F5C400]" aria-hidden="true" />
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
                Empowering young professionals with the skills, knowledge and opportunities to contribute to a more effective, accountable and professional public service in South Sudan.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('about');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 rounded bg-[#F5C400] px-6 py-3 text-sm font-semibold text-[#123B70] whitespace-nowrap transition-colors duration-150 hover:bg-[#E0B200]"
                >
                  <span>Discover the Programme</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('structure');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 rounded border border-white/60 bg-transparent px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:border-[#F5C400] hover:text-[#F5C400]"
                >
                  <span>Explore Opportunities</span>
                </button>
              </div>
            </div>

            {/* Right Column: Dedicated Hero Image Frame */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-md border-2 border-[#F5C400]/70 bg-[#0B274D] shadow-xl">
                <InstitutionalPhoto
                  src={IMAGES.hero}
                  alt="Group photograph of South Sudanese Young Professionals Program participants"
                  aspectClass="aspect-[3/2]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. YPP at a Glance Institutional Strip */}
      <section
        aria-labelledby="glance-heading"
        className="border-b border-[#123B70]/10 bg-[#F2F5F9]"
      >
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold text-[#123B70]">
                Institutional Profile <span aria-hidden="true">·</span> Confirmed Framework
              </p>
              <h2 id="glance-heading" className="mt-1 font-editorial text-2xl font-bold text-[#123B70]">
                YPP at a Glance
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#263445]/75">
              YPP operates under the parent BIFEPS project. Parent project financing figures are not presented as YPP’s standalone budget.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {YPP_GLANCE_ITEMS.map((item) => (
              <div
                key={item.label}
                className="flex flex-col justify-between rounded-md border border-[#123B70]/12 bg-white p-5"
              >
                <div>
                  <p className="text-xs font-medium text-[#263445]/70">{item.label}</p>
                  <p className="mt-2 font-editorial text-xl font-bold text-[#123B70]">
                    {item.value}
                  </p>
                </div>
                <p className="mt-3 border-t border-[#123B70]/10 pt-2.5 text-xs leading-relaxed text-[#263445]/80">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* C. Programme Introduction */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold text-[#123B70]">
                Programme Overview <span aria-hidden="true">·</span> BIFEPS Initiative
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-bold text-[#123B70] sm:text-4xl">
                Establishing a Merit-Based Pipeline for South Sudan’s Civil Service
              </h2>
              <div className="mt-4 h-1 w-16 bg-[#F5C400]" aria-hidden="true" />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#263445]">
                <p>
                  The Young Professionals Program is an initiative under the Building Institutional Foundations for an Effective Public Service (BIFEPS), designed to establish a merit-based pipeline of future public service talent in South Sudan.
                </p>
                <p>
                  The programme seeks to support the development of young professionals through opportunities for professional growth, skills development and meaningful contributions to public institutions.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('about');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 rounded bg-[#123B70] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B274D]"
                >
                  <span>Read Programme Background</span>
                  <ArrowRight className="h-4 w-4 text-[#F5C400]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('results');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#123B70] underline decoration-[#F5C400] decoration-2 underline-offset-4 hover:text-[#0B274D]"
                >
                  <span>View Confirmed Launch Milestone</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <InstitutionalPhoto
                src={IMAGES.aboutLeadership}
                alt="Young South Sudanese professionals participating in a group training and mentorship session"
                aspectClass="aspect-[4/3] lg:h-full"
                className="rounded-md"
                caption="Collaborative group training and professional development sessions for South Sudanese young professionals."
              />
            </div>
          </div>
        </div>
      </section>

      {/* E. Why Young Professionals Matter */}
      <section className="border-y border-[#123B70]/10 bg-[#F2F5F9] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#123B70]">
              Strategic Rationale <span aria-hidden="true">·</span> Institutional Renewal
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold text-[#123B70] sm:text-4xl">
              Why Young Professionals Matter to Public Service Transformation
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY_YPP_MATTERS.map((pillar) => (
              <div
                key={pillar.index}
                className="rounded-md border border-[#123B70]/12 bg-white p-6"
              >
                <span className="font-mono text-sm font-medium text-[#123B70]">
                  {pillar.index}.
                </span>
                <h3 className="mt-2 font-editorial text-xl font-semibold text-[#123B70]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#263445]/85">
                  {pillar.description}
                </p>
              </div>
            ))}

            <div className="flex flex-col justify-between rounded-md bg-[#123B70] p-6 text-white">
              <div>
                <Building2 className="h-6 w-6 text-[#F5C400]" aria-hidden="true" />
                <h3 className="mt-4 font-editorial text-xl font-semibold text-white">
                  Coordinated National Stewardship
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/85">
                  Guided by the Ministry of Public Service and Human Resource Development (MoPS&amp;HRD) to build lasting institutional capability across South Sudan.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onNavigate('about');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#F5C400] hover:underline"
              >
                <span>Explore Institutional Arrangements</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* F. Key Programme Features */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#123B70]">
                Proposed Programme Design <span aria-hidden="true">·</span> Subject to Official Confirmation
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-bold text-[#123B70] sm:text-4xl">
                Key Programme Features
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                onNavigate('structure');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex shrink-0 items-center gap-2 rounded border border-[#123B70] px-4 py-2 text-xs font-semibold text-[#123B70] whitespace-nowrap transition-colors hover:bg-[#123B70] hover:text-white"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>View Programme Structure</span>
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {KEY_FEATURES.map((feat, index) => (
              <div
                key={feat.index}
                className="rounded-md border border-[#123B70]/15 bg-[#F2F5F9] p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-[#F5C400]">
                    {featureIcons[index]}
                  </div>
                  <p className="text-right text-xs font-medium text-[#263445]/70">
                    {feat.status}
                  </p>
                </div>
                <h3 className="mt-4 font-editorial text-xl font-bold text-[#123B70]">
                  {feat.index}. {feat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#263445]/85">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G. Latest Updates */}
      <section className="border-t border-[#123B70]/10 bg-[#F2F5F9] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold text-[#123B70]">
                News &amp; Milestones <span aria-hidden="true">·</span> Confirmed &amp; Sample Entries Clearly Distinguished
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-bold text-[#123B70] sm:text-4xl">
                Latest Updates
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5 rounded-md bg-white p-1 border border-[#123B70]/10">
              {updateCategories.map((cat) => {
                const active = selectedUpdateFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedUpdateFilter(cat)}
                    className={`rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#123B70] text-[#F5C400]'
                        : 'text-[#263445] hover:bg-[#F2F5F9]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredUpdates.map((item) => {
              const isConfirmed = item.verificationStatus === 'Confirmed Milestone';
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between overflow-hidden rounded-md border border-[#123B70]/12 bg-white"
                >
                  <div>
                    {item.image && (
                      <InstitutionalPhoto
                        src={item.image}
                        alt={item.imageAlt || item.title}
                        aspectClass="aspect-[16/9]"
                      />
                    )}
                    <div className="p-6">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#263445]/75">
                        <span className="font-semibold text-[#123B70]">{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 font-medium text-[#123B70]">
                          {isConfirmed && (
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#123B70]" aria-hidden="true" />
                          )}
                          {item.verificationStatus}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono">{item.dateLabel}</span>
                      </div>

                      <h3 className="mt-3 font-editorial text-xl font-bold text-[#123B70]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#263445]/85">
                        {item.summary}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-[#123B70]/10 px-6 py-4">
                    <button
                      type="button"
                      onClick={() => onSelectArticle(item)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#123B70] transition-colors hover:text-[#0B274D]"
                    >
                      <span>Read Full Update</span>
                      <ArrowRight className="h-4 w-4 text-[#123B70]" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
