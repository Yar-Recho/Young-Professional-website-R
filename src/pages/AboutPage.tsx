import React from 'react';
import { ArrowRight, Building2, Compass, ShieldCheck } from 'lucide-react';
import {
  IMAGES,
  INSTITUTIONAL_ARRANGEMENTS,
  PROGRAMME_OBJECTIVES,
} from '../data/yppData';
import { PageId } from '../types/ypp';
import { InstitutionalPhoto } from '../components/InstitutionalPhoto';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div>
      {/* Institutional Page Header */}
      <section className="bg-[#123B70] py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#F5C400]">
            Home <span aria-hidden="true">/</span> About the Programme
          </p>
          <h1 className="mt-3 max-w-3xl font-editorial text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            About the Young Professionals Program
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">
            Understanding the strategic purpose, institutional governance, and foundational objectives of South Sudan’s public service talent pipeline under BIFEPS.
          </p>
        </div>
      </section>

      {/* A. Programme Background */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#123B70]">
                01. Programme Background
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-bold text-[#123B70]">
                Why Developing Young Public Service Professionals Matters for South Sudan
              </h2>
              <div className="mt-4 h-1 w-14 bg-[#F5C400]" aria-hidden="true" />

              <div className="mt-6 max-w-prose space-y-4 text-base leading-relaxed text-[#263445]">
                <p>
                  Building an effective, accountable, and responsive civil service requires sustained investment in human capital. For South Sudan’s public institutions to deliver essential services reliably, ministries and agencies depend on skilled civil servants who combine technical rigor with public service integrity.
                </p>
                <p>
                  Establishing structured pathways for professional talent development ensures that capable university graduates and early-career professionals can transition into public administration with systematic induction, mentorship, and practical operational exposure.
                </p>
                <p>
                  A commitment to merit-based recruitment strengthens institutional credibility and equal opportunity—signaling that entry and advancement in public service rest on competence, preparation, and dedication to national development. Over time, cultivating future institutional leaders creates sustainable human resource capacity across government.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <InstitutionalPhoto
                src={IMAGES.aboutLeadership}
                alt="Young South Sudanese professionals engaging in a facilitated training discussion"
                aspectClass="aspect-[4/3]"
                className="rounded-md"
                caption="Collaborative learning, peer exchange, and guided capacity building for emerging public servants."
              />
            </div>
          </div>
        </div>
      </section>

      {/* B. Programme Overview */}
      <section className="border-y border-[#123B70]/10 bg-[#F2F5F9] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#123B70]">
              02. Programme Overview <span aria-hidden="true">·</span> Parent Project Context
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold text-[#123B70]">
              The Relationship Between YPP and BIFEPS
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#263445]">
              The Young Professionals Program (YPP) operates exclusively as a dedicated talent-pipeline initiative under the Building Institutional Foundations for an Effective Public Service (BIFEPS). While BIFEPS serves as the overarching Government-owned project supported by the World Bank, this portal focuses solely on YPP and its role in nurturing future civil service leaders.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: 'Government Ownership',
                value: 'Government of South Sudan',
                text: 'Owned by the Government of South Sudan to anchor long-term civil service capacity within national institutions.',
              },
              {
                label: 'Development Partner',
                value: 'World Bank',
                text: 'Funded through the World Bank-supported BIFEPS framework (total BIFEPS funding is not allocated solely to YPP).',
              },
              {
                label: 'Coordinating Body',
                value: 'MoPS&HRD',
                text: 'Coordinated by the Ministry of Public Service and Human Resource Development in alignment with civil service policy.',
              },
              {
                label: 'Dedicated Focus',
                value: 'Public Service Talent',
                text: 'Focused on developing emerging professionals through merit-based pathways and structured institutional exposure.',
              },
            ].map((card) => (
              <div
                key={card.label}
                className="rounded-md border border-[#123B70]/12 bg-white p-6"
              >
                <p className="text-xs font-medium text-[#263445]/70">{card.label}</p>
                <h3 className="mt-2 font-editorial text-xl font-bold text-[#123B70]">
                  {card.value}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#263445]/85">
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* C. Programme Objectives */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold text-[#123B70]">
                03. Programme Objectives <span aria-hidden="true">·</span> Subject to Validation Against Approved Documents
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-bold text-[#123B70]">
                Suggested Core Objectives
              </h2>
            </div>
          </div>

          <div className="mt-8 divide-y divide-[#123B70]/12 border-y border-[#123B70]/12">
            {PROGRAMME_OBJECTIVES.map((obj) => (
              <div
                key={obj.index}
                className="grid grid-cols-1 gap-4 py-6 md:grid-cols-12 md:items-baseline"
              >
                <div className="font-mono text-sm font-medium text-[#123B70] md:col-span-1">
                  {obj.index}.
                </div>
                <h3 className="font-editorial text-xl font-semibold text-[#123B70] md:col-span-5">
                  {obj.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#263445]/85 md:col-span-6">
                  {obj.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D. Vision and Mission */}
      <section className="bg-[#123B70] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#F5C400]">
            04. Guiding Direction <span aria-hidden="true">·</span> Proposed Statements
          </p>
          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div className="border-y border-white/20 py-8">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#F5C400]">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Proposed Vision</span>
              </div>
              <blockquote className="mt-4 font-editorial text-2xl italic leading-snug text-white">
                &ldquo;To develop a new generation of competent, ethical and innovative public service professionals who contribute to South Sudan&apos;s institutional transformation and national development.&rdquo;
              </blockquote>
            </div>

            <div className="border-y border-white/20 py-8">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#F5C400]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Proposed Mission</span>
              </div>
              <blockquote className="mt-4 font-editorial text-2xl italic leading-snug text-white">
                &ldquo;To empower young professionals through merit-based opportunities, professional development and practical exposure to public administration, strengthening their capacity to serve and lead public institutions.&rdquo;
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* E. Institutional Arrangements */}
      <section className="bg-[#F2F5F9] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#123B70]">
              05. Institutional Arrangements
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold text-[#123B70]">
              Governance and Institutional Responsibilities
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {INSTITUTIONAL_ARRANGEMENTS.map((item) => (
              <div
                key={item.institution}
                className="rounded-md border border-[#123B70]/12 bg-white p-6"
              >
                <div className="flex items-center gap-2.5 text-xs font-semibold text-[#123B70]">
                  <Building2 className="h-4 w-4 text-[#123B70]" aria-hidden="true" />
                  <span>{item.role}</span>
                </div>
                <h3 className="mt-2 font-editorial text-xl font-bold text-[#123B70]">
                  {item.institution}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#263445]/85">
                  {item.responsibilities}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex justify-end">
            <button
              type="button"
              onClick={() => {
                onNavigate('structure');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 rounded bg-[#F5C400] px-6 py-3 text-sm font-semibold text-[#123B70] transition-colors hover:bg-[#E0B200]"
            >
              <span>Next: Explore Programme Structure</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
