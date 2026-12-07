import React, { useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Compass,
  Layers,
} from 'lucide-react';
import {
  IMAGES,
  PARTICIPATING_MDAS,
  PROGRAMME_JOURNEY_STAGES,
  RECRUITMENT_STAGES,
} from '../data/yppData';
import { PageId } from '../types/ypp';
import { InstitutionalPhoto } from '../components/InstitutionalPhoto';

interface StructurePageProps {
  onNavigate: (page: PageId) => void;
}

export const StructurePage: React.FC<StructurePageProps> = ({ onNavigate }) => {
  const [selectedStageIndex, setSelectedStageIndex] = useState(0);
  const [selectedJourneyIndex, setSelectedJourneyIndex] = useState(0);

  const activeStage = RECRUITMENT_STAGES[selectedStageIndex];
  const activeJourney = PROGRAMME_JOURNEY_STAGES[selectedJourneyIndex];

  return (
    <div>
      {/* Page Banner */}
      <section className="bg-[#123B70] py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#F5C400]">
            Home <span aria-hidden="true">/</span> Programme Structure
          </p>
          <h1 className="mt-3 max-w-3xl font-editorial text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            How the Young Professionals Program Operates
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">
            An overview of the completed merit-based recruitment and induction sequence, alongside professional development curricula, mentorship frameworks, and institutional learning pathways.
          </p>
        </div>
      </section>

      {/* A. Completed Recruitment & Induction Sequence */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Heading, 5 Completed Stages & Detail */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#123B70]">
                01. Recruitment, Selection &amp; Onboarding <span aria-hidden="true">·</span> Completed Stages (01–05)
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-bold text-[#123B70]">
                From Programme Announcement to Placement and Induction
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#263445]/85">
                Each stage below outlines how candidates moved through a transparent, merit-based process—from the initial public call through placement in host institutions. Select any stage to read what took place at that step.
              </p>

              {/* 5-Stage Selector Grid */}
              <div className="mt-8 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {RECRUITMENT_STAGES.map((stage, idx) => {
                  const isSelected = idx === selectedStageIndex;
                  return (
                    <button
                      key={stage.step}
                      type="button"
                      onClick={() => setSelectedStageIndex(idx)}
                      aria-pressed={isSelected}
                      className={`flex flex-col justify-between rounded-md border p-4 text-left transition-colors duration-150 ${
                        idx === RECRUITMENT_STAGES.length - 1 ? 'sm:col-span-2' : ''
                      } ${
                        isSelected
                          ? 'border-[#123B70] bg-[#123B70] text-white shadow-sm'
                          : 'border-[#123B70]/15 bg-[#F2F5F9] text-[#263445] hover:border-[#123B70]/45 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-xs font-medium ${
                            isSelected ? 'text-[#F5C400]' : 'text-[#123B70]'
                          }`}
                        >
                          Stage {stage.step}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-medium ${
                            isSelected ? 'text-[#F5C400]' : 'text-[#123B70]'
                          }`}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{stage.status}</span>
                        </span>
                      </div>
                      <h3
                        className={`mt-2 text-sm font-bold leading-snug ${
                          isSelected ? 'text-white' : 'text-[#123B70]'
                        }`}
                      >
                        {stage.title}
                      </h3>
                      <p
                        className={`mt-1 text-xs leading-relaxed ${
                          isSelected ? 'text-white/80' : 'text-[#263445]/75'
                        }`}
                      >
                        {stage.shortDesc}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Active Stage Detail Card */}
              <div className="mt-6 rounded-md border border-[#123B70]/15 bg-[#F2F5F9] p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#123B70]/12 pb-4">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#123B70]">
                    <CheckCircle2 className="h-4 w-4 text-[#123B70]" aria-hidden="true" />
                    <span>
                      Stage {activeStage.step} of 05 <span aria-hidden="true">·</span> {activeStage.status}
                    </span>
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={selectedStageIndex === 0}
                      onClick={() => setSelectedStageIndex((prev) => Math.max(0, prev - 1))}
                      className="rounded border border-[#123B70]/25 bg-white px-3 py-1.5 text-xs font-semibold text-[#123B70] transition-colors hover:border-[#123B70] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Previous Stage
                    </button>
                    <button
                      type="button"
                      disabled={selectedStageIndex === RECRUITMENT_STAGES.length - 1}
                      onClick={() =>
                        setSelectedStageIndex((prev) =>
                          Math.min(RECRUITMENT_STAGES.length - 1, prev + 1)
                        )
                      }
                      className="rounded bg-[#123B70] px-3 py-1.5 text-xs font-semibold text-[#F5C400] transition-colors hover:bg-[#0B274D] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Next Stage
                    </button>
                  </div>
                </div>

                <h3 className="mt-4 font-editorial text-2xl font-bold text-[#123B70]">
                  {activeStage.step}. {activeStage.title}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-[#263445]">
                  {activeStage.summary}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#263445]/80">
                  {activeStage.detail}
                </p>
              </div>
            </div>

            {/* Right Column: Dedicated Picture Frame Next to Recruitment Stages */}
            <div className="flex flex-col lg:col-span-5">
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-md border border-[#123B70]/15 bg-[#F2F5F9] p-5">
                <div>
                  <div className="overflow-hidden rounded border border-[#123B70]/10">
                    <InstitutionalPhoto
                      src={IMAGES.recruitmentStage}
                      alt="Candidates seated in an assessment hall during merit-based recruitment and selection"
                      aspectClass="aspect-[3/2]"
                      className="rounded"
                    />
                  </div>
                  <div className="mt-5 border-t border-[#123B70]/10 pt-4">
                    <p className="text-xs font-semibold text-[#123B70]">
                      Merit-Based Assessment &amp; Induction
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#263445]/85">
                      Candidates participated in structured written assessments and merit-based evaluations prior to final selection, orientation, and institutional placement.
                    </p>
                  </div>
                </div>
                <p className="mt-4 border-t border-[#123B70]/10 pt-3 text-xs text-[#263445]/70">
                  Stage 01–05 Status: Completed under MoPS&amp;HRD &amp; BIFEPS coordination
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. Institutional Placement & Experience */}
      <section className="border-y border-[#123B70]/10 bg-[#F2F5F9] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 rounded-md border border-[#123B70]/15 bg-white p-8 lg:grid-cols-12 lg:p-10">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#123B70]">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
                <span>02. Institutional Placement &amp; Experience</span>
              </div>
              <h2 className="mt-3 font-editorial text-2xl font-bold text-[#123B70] sm:text-3xl">
                Practical Exposure Within Public Institutions
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#263445]/85">
                Where applicable, practical placement inside participating Government of South Sudan institutions bridges theoretical training and everyday public administration—allowing young professionals to support real ministerial operations while learning institutional workflows.
              </p>
            </div>
            <div className="lg:col-span-6">
              <ul className="space-y-3.5 rounded-md border border-[#123B70]/10 bg-[#F2F5F9] p-6 text-sm text-[#263445]">
                <li className="flex items-start gap-2.5">
                  <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#123B70]" aria-hidden="true" />
                  <span>Direct supervision by designated host ministry focal officers</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#123B70]" aria-hidden="true" />
                  <span>Host placements across six participating Government of South Sudan MDAs</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* C. Participating MDAs */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#123B70]">
              03. Host Institutions <span aria-hidden="true">·</span> Government of South Sudan
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold text-[#123B70]">
              Participating Ministries, Departments &amp; Agencies (MDAs)
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#263445]/85">
              Young Professionals are placed across six participating Government of South Sudan ministries to gain practical public administration experience while supporting institutional operations.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PARTICIPATING_MDAS.map((mda) => (
              <div
                key={mda.code}
                className="flex flex-col justify-between rounded-md border border-[#123B70]/12 bg-[#F2F5F9] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="h-1 w-10 bg-[#F5C400]" aria-hidden="true" />
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#123B70]">
                      <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>MDA {mda.code}</span>
                    </span>
                  </div>
                  <h3 className="mt-4 font-editorial text-xl font-bold text-[#123B70]">
                    {mda.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#263445]/85">
                    {mda.focus}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#123B70]/10 pt-3 text-xs font-semibold text-[#123B70]">
                  {mda.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D. Interactive Sample Programme Journey Timeline */}
      <section className="border-t border-[#123B70]/10 bg-[#F2F5F9] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#123B70]">
                04. Programme Journey <span aria-hidden="true">·</span> Three-Phase Sequence
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-bold text-[#123B70]">
                Interactive Young Professional Journey
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                onNavigate('results');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex shrink-0 items-center gap-2 rounded bg-[#F5C400] px-5 py-2.5 text-xs font-semibold text-[#123B70] whitespace-nowrap transition-colors hover:bg-[#E0B200]"
            >
              <span>View Results &amp; Milestones</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Timeline Selector Rail */}
            <div className="space-y-2 lg:col-span-5">
              {PROGRAMME_JOURNEY_STAGES.map((stage, idx) => {
                const isSelected = idx === selectedJourneyIndex;
                return (
                  <button
                    key={stage.phase}
                    type="button"
                    onClick={() => setSelectedJourneyIndex(idx)}
                    aria-pressed={isSelected}
                    className={`flex w-full items-center justify-between rounded-md border px-5 py-4 text-left transition-colors ${
                      isSelected
                        ? 'border-[#123B70] bg-[#123B70] text-white'
                        : 'border-[#123B70]/15 bg-white text-[#263445] hover:border-[#123B70]/40'
                    }`}
                  >
                    <div>
                      <p
                        className={`font-mono text-xs ${
                          isSelected ? 'text-[#F5C400]' : 'text-[#123B70]'
                        }`}
                      >
                        {stage.phase}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold">{stage.title}</p>
                    </div>
                    <Compass
                      className={`h-4 w-4 shrink-0 ${
                        isSelected ? 'text-[#F5C400]' : 'text-[#123B70]/60'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Phase Detail Panel */}
            <div className="rounded-md border border-[#123B70]/15 bg-white p-6 sm:p-8 lg:col-span-7">
              <p className="font-mono text-xs font-medium text-[#123B70]">
                {activeJourney.phase} <span aria-hidden="true">·</span> {activeJourney.durationNote}
              </p>
              <h3 className="mt-2 font-editorial text-2xl font-bold text-[#123B70]">
                {activeJourney.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#263445]">
                {activeJourney.summary}
              </p>

              <div className="mt-6 border-t border-[#123B70]/12 pt-5">
                <p className="text-xs font-semibold text-[#123B70]">
                  Key Phase Activities
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-[#263445]">
                  {activeJourney.deliverables.map((deliv) => (
                    <li key={deliv} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#123B70]"
                        aria-hidden="true"
                      />
                      <span>{deliv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
