import React from "react";
import { Globe, Users, Rss, Layers } from "lucide-react";

interface FooterProps {
  setActiveTab: (tab: string) => void;
  activeTab: string;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab, activeTab }) => {
  return (
    <footer className="w-full bg-brand-primary border-t-4 border-brand-secondary text-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-6 md:px-10 py-12 max-w-[1280px] mx-auto">
        <div className="flex flex-col gap-6">
          <div className="font-display text-3xl text-white tracking-widest">
            ESU WILDLIFE CLUB
          </div>
          <p className="text-zinc-300 font-sans text-sm max-w-sm leading-relaxed">
            Dedicated to the preservation, study, and ethical interaction with
            our planet's most resilient species. Built by explorers, for explorers.
          </p>
          <div className="text-zinc-400 font-mono text-xs uppercase tracking-widest mt-2">
            © 2026 ESU WILDLIFE CLUB. TRACKING THE UNTAMED.
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div className="flex flex-col gap-4">
            <h4 className="font-mono font-bold text-sm text-brand-secondary-container uppercase tracking-wide">
              Navigate
            </h4>
            <a
              href="#privacy"
              onClick={(e) => e.preventDefault()}
              className="text-zinc-300 font-sans text-sm hover:text-white hover:underline transition-all"
            >
              Privacy Policy
            </a>
            <button
              onClick={() => setActiveTab("blog")}
              className={`text-left text-sm ${
                activeTab === "blog"
                  ? "text-brand-secondary-container font-mono font-bold"
                  : "text-zinc-300 font-sans hover:text-white hover:underline"
              }`}
            >
              Field Guide
            </button>
            <button
              onClick={() => setActiveTab("contact")}
              className={`text-left text-sm ${
                activeTab === "contact"
                  ? "text-brand-secondary-container font-mono font-bold"
                  : "text-zinc-300 font-sans hover:text-white hover:underline"
              }`}
            >
              Safety Manual
            </button>
            <button
              onClick={() => setActiveTab("contact")}
              className="text-left text-zinc-300 font-sans text-sm hover:text-white hover:underline"
            >
              Join the Pack
            </button>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="font-mono font-bold text-sm text-brand-secondary-container uppercase tracking-wide">
              Socials / Feeds
            </h4>
            <div className="flex gap-3 mt-1">
              <a
                href="#web"
                onClick={(e) => e.preventDefault()}
                title="Public Web Network"
                className="w-10 h-10 border border-zinc-600 rounded flex items-center justify-center hover:bg-brand-secondary-container hover:text-brand-primary hover:border-brand-neutral transition-all"
              >
                <Globe className="w-5 h-5" />
              </a>
              <a
                href="#group"
                onClick={(e) => e.preventDefault()}
                title="Club Group Coordinator"
                className="w-10 h-10 border border-zinc-600 rounded flex items-center justify-center hover:bg-brand-secondary-container hover:text-brand-primary hover:border-brand-neutral transition-all"
              >
                <Users className="w-5 h-5" />
              </a>
              <a
                href="#rss"
                onClick={(e) => e.preventDefault()}
                title="Ranger Dispatch SSR RSS"
                className="w-10 h-10 border border-zinc-600 rounded flex items-center justify-center hover:bg-brand-secondary-container hover:text-brand-primary hover:border-brand-neutral transition-all"
              >
                <Rss className="w-5 h-5" />
              </a>
            </div>
            <p className="text-xs text-zinc-400 mt-2 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-brand-secondary-container" />
              <span>Telemetry Feed Sync: ONLINE</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
