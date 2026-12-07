import React, { useState } from 'react';
import { Mail, MapPin, Phone, Globe, Share2 } from 'lucide-react';
import { BRAND_MESSAGE, NAV_ITEMS } from '../data/yppData';
import { PageId } from '../types/ypp';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const handleLink = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSocialClick = (channel: string) => {
    setSocialNotice(
      `Official ${channel} channel link will be connected once verified by MoPS&HRD and the BIFEPS PMU.`
    );
  };

  return (
    <footer className="bg-[#123B70] text-white">
      {/* Brand Message Ribbon */}
      <div className="border-b border-white/15 bg-[#0B274D]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-4 py-5 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#F5C400]">
            {BRAND_MESSAGE}
          </p>
          <p className="text-xs text-white/80">
            Government of South Sudan · MoPS&amp;HRD · World Bank Funded Parent Project (BIFEPS)
          </p>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Institutional Identification */}
          <div>
            <h2 className="font-editorial text-lg font-bold text-white">
              Young Professionals Program (YPP)
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80">
              Dedicated to building a merit-based pipeline of emerging public service talent in South Sudan under the Building Institutional Foundations for an Effective Public Service (BIFEPS).
            </p>
            <p className="mt-4 text-xs leading-relaxed text-white/70">
              Owned by the Government of South Sudan, coordinated by the Ministry of Public Service and Human Resource Development (MoPS&amp;HRD), and supported under the World Bank-funded BIFEPS project.
            </p>
          </div>

          {/* Portal Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-[#F5C400]">Portal Navigation</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleLink(item.id)}
                    className="text-white/85 transition-colors hover:text-[#F5C400]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div>
            <h3 className="text-sm font-semibold text-[#F5C400]">Institutional Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C400]" aria-hidden="true" />
                <span>
                  MoPS&amp;HRD &amp; BIFEPS PMU
                  <br />
                  Ministries Complex, Juba, South Sudan (Office Suite To Be Confirmed)
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#F5C400]" aria-hidden="true" />
                <span>ypp-info@[domain-pending-pmu].gov.ss</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#F5C400]" aria-hidden="true" />
                <span>Telephone: To be confirmed by PMU</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0 text-[#F5C400]" aria-hidden="true" />
                <span>Official URL: Pending final institutional domain</span>
              </li>
            </ul>
          </div>

          {/* Official Communications Channels */}
          <div>
            <h3 className="text-sm font-semibold text-[#F5C400]">Official Channels</h3>
            <p className="mt-4 text-sm leading-relaxed text-white/80">
              Follow official MoPS&amp;HRD and BIFEPS YPP communications for verified updates and announcements.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {['LinkedIn', 'X / Twitter', 'Facebook', 'YouTube'].map((channel) => (
                <button
                  key={channel}
                  type="button"
                  onClick={() => handleSocialClick(channel)}
                  className="inline-flex items-center gap-1.5 rounded border border-white/25 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#F5C400] hover:text-[#F5C400]"
                >
                  <Share2 className="h-3 w-3" aria-hidden="true" />
                  <span>{channel}</span>
                </button>
              ))}
            </div>
            {socialNotice && (
              <p className="mt-3 rounded border border-[#F5C400]/40 bg-[#0B274D] p-2.5 text-xs leading-relaxed text-white/90">
                {socialNotice}
              </p>
            )}
          </div>
        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="mt-10 border-t border-white/15 pt-6 text-xs text-white/70 sm:flex sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} BIFEPS Young Professionals Program (YPP) · Ministry of Public Service &amp; Human Resource Development, Government of South Sudan.
          </p>
          <p className="mt-2 sm:mt-0">
            Prototype Digital Information Platform · Confirmed Milestones &amp; Placeholder Arrangements Clearly Labelled
          </p>
        </div>
      </div>
    </footer>
  );
};
