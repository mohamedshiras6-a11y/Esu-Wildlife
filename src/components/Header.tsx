import React, { useState } from "react";
import { Search, Compass, Menu, X } from "lucide-react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onSearch: (query: string) => void;
  onRegisterClick: () => void;
  clubLogo?: string | null;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onSearch,
  onRegisterClick,
  clubLogo,
}) => {
  const [searchVal, setSearchVal] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchVal);
  };

  const navItems = [
    { id: "home", label: "Home" },
    { id: "blog", label: "Blog" },
    { id: "contact", label: "Contact" },
    { id: "admin", label: "Admin" },
  ];

  return (
    <header className="w-full sticky top-0 z-50 bg-[#012d1d] border-b-2 border-brand-neutral shadow-[4px_4px_0px_0px_rgba(40,24,11,1)] text-white">
      <div className="flex justify-between items-center px-4 md:px-10 py-4 max-w-[1280px] mx-auto">
        {/* Brand Logo */}
        <div
          onClick={() => setActiveTab("home")}
          className="font-display text-2xl uppercase tracking-wider text-white cursor-pointer hover:opacity-80 transition-opacity flex items-center gap-2 animate-in fade-in"
        >
          {clubLogo ? (
            <img
              src={clubLogo}
              alt="Club Logo"
              className="w-8 h-8 object-cover rounded-full border border-white"
            />
          ) : (
            <Compass className="w-6 h-6 text-[#ffb702] stroke-[2.5]" />
          )}
          <span>ESU WILDLIFE</span>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex gap-8 items-center">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setMobileMenuOpen(false);
              }}
              className={`font-mono text-sm tracking-wide font-bold hover:text-[#ffb702] hover:translate-y-[-1px] transition-all cursor-pointer ${
                activeTab === item.id
                  ? "text-[#ffb702] underline decoration-2 underline-offset-4"
                  : "text-zinc-100"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Search & Actions */}
        <div className="flex items-center gap-3">
          <form
            onSubmit={handleSearchSubmit}
            className="hidden sm:flex items-center bg-[#1b4332] rounded px-3 py-1 border-2 border-brand-neutral"
          >
            <Search className="w-4 h-4 text-zinc-300 mr-1.5" />
            <input
              type="text"
              placeholder="Search entries..."
              value={searchVal}
              onChange={(e) => {
                setSearchVal(e.target.value);
                onSearch(e.target.value);
              }}
              className="bg-transparent border-none focus:outline-none text-xs font-mono font-bold w-32 text-white placeholder:text-zinc-400"
            />
          </form>

          <button
            onClick={onRegisterClick}
            className="bg-[#ffb702] hover:bg-yellow-400 text-[#012d1d] font-mono font-bold px-5 py-1.5 border-2 border-brand-neutral rounded shadow-[2px_2px_0px_0px_rgba(40,24,11,1)] hover:translate-y-[-1.5px] hover:shadow-[3px_3px_0px_0px_rgba(40,24,11,1)] transition-all active:translate-y-[1px] active:shadow-none cursor-pointer"
          >
            Register
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 hover:bg-[#1b4332] border-2 border-brand-neutral rounded text-white cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Backdrop */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#012d1d] px-4 py-6 border-t-2 border-brand-neutral flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-200">
          <form onSubmit={handleSearchSubmit} className="flex items-center bg-[#1b4332] rounded px-3 py-2 border-2 border-brand-neutral">
            <Search className="w-4 h-4 text-zinc-300 mr-2" />
            <input
              type="text"
              placeholder="Search expeditions..."
              value={searchVal}
              onChange={(e) => {
                setSearchVal(e.target.value);
                onSearch(e.target.value);
              }}
              className="bg-transparent border-none focus:outline-none text-sm font-mono text-white placeholder:text-zinc-400 w-full"
            />
          </form>
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`py-2 text-left font-display text-lg px-3 border-2 border-transparent rounded hover:border-brand-neutral hover:bg-[#1b4332] hover:text-[#ffb702] transition-all ${
                  activeTab === item.id
                    ? "bg-[#1b4332] text-[#ffb702] border-brand-neutral"
                    : "text-zinc-100"
                }`}
              >
                {item.label.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
