import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { InteractiveShader } from "./components/InteractiveShader";
import { UploadModal } from "./components/UploadModal";
import { BlogReaderModal } from "./components/BlogReaderModal";
import {
  initialExpeditions,
  initialBlogPosts,
  initialRecentExpeditions,
  initialAdminLogs,
} from "./data/mockData";
import { Expedition, BlogPost, AdminLog, Inquiry } from "./types";
import {
  Calendar,
  Compass,
  MapPin,
  Flame,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  LayoutDashboard,
  PlusSquare,
  FileText,
  LogOut,
  AlertTriangle,
  Layers,
  Upload,
  Edit2,
  Eye,
  Trash2,
  Mail,
  User,
  CheckCircle2,
  BookOpen,
  PhoneCall,
  Activity,
  Award,
  X
} from "lucide-react";

export default function App() {
  // Club Logo State
  const [clubLogo, setClubLogo] = useState<string | null>(() => {
    return localStorage.getItem("esu_club_logo");
  });

  // Admin Login States
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => {
    return sessionStorage.getItem("esu_admin_auth") === "true";
  });
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [loginError, setLoginError] = useState("");

  // App state variables
  const [activeTab, setActiveTab] = useState<string>("home");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Core records state (can be modified in Admin/Contact tabs)
  const [expeditions, setExpeditions] = useState<Expedition[]>(initialExpeditions);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(initialBlogPosts);
  const [recentExpeditions, setRecentExpeditions] = useState(initialRecentExpeditions);
  const [adminLogs, setAdminLogs] = useState<AdminLog[]>(initialAdminLogs);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);

  // Modals state
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  // Email state for footer/home signup
  const [emailSignup, setEmailSignup] = useState("");
  const [signupSuccess, setSignupSuccess] = useState(false);

  // Contact form state
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactENumber, setContactENumber] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactInterests, setContactInterests] = useState<string[]>(["TRACKING"]);
  const [contactFeedback, setContactFeedback] = useState(false);

  // Active admin menu state item (Manage Posts, New Post, etc.)
  const [adminView, setAdminView] = useState("dashboard");

  // Blog slide pointer for horizontal recent logs
  const [sliderIndex, setSliderIndex] = useState(0);

  // Scroll to featured elements
  const handleScrollToExplore = () => {
    const el = document.getElementById("featured-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleRegisterCTA = () => {
    window.open("https://bit.ly/WildLifeESOFTKandy", "_blank", "noopener,noreferrer");
  };

  // Search filtering
  const filteredExpeditions = expeditions.filter(
    (exp) =>
      exp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exp.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exp.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exp.species.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredBlogPosts = blogPosts.filter(
    (post) =>
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Admin Log handlers
  const handleCommitLog = (newLog: {
    title: string;
    subtitle: string;
    category: string;
    date: string;
    notes?: string;
  }) => {
    const randomId = Math.floor(1000 + Math.random() * 9000).toString();
    const freshLog: AdminLog = {
      id: randomId,
      title: newLog.title,
      subtitle: newLog.subtitle,
      category: newLog.category,
      date: newLog.date,
      status: "Active",
      notes: newLog.notes || "Recorded via digital protocol.",
    };

    setAdminLogs([freshLog, ...adminLogs]);

    // Also populate a blog post and featured expedition dynamically to show full integrated data sync!
    const randomImgUrls = [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCbhcysroElzuVAIpqd52tOp1Y2NTbk8ATykXPOGfly6YqO5smLA7xf68UT5bj6-tNTjhmTx-YxjDxP2lrpxsWTmBb7cBoLZNWCkVS2JvJFgaH53PNxeGNyeRIE83Z3ljRig8JBhEVOpfzRK2cCRJGesMe9EOaUdshroombD08JyvR2zHvdQNwbUt_syrNDQUqFC8ZQ93Ub6stLXHSNVJSCb7VuBz2LHUotg9MCYYPZb6iKMDdhz-SnPZZcmu40LYpC-SUXPTOSbFTm",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBpUVl6rA4GIHhjCzac_9DxBO-oQabDd3FuUChtRH8Fu4EVR-yToFgh_SIQHVZMO9MP5tLg9VonMgKhEqBXmJZJN-wvLAaejtmdHefpdN-rxURgyOBEcY3W4PD6qPbJQjzDqZxQ9YDUbAw-yD5PguWnxw9pddAmcoWQbP-MH0Uyh-T-orVh3E8fJeXj2tf_p4X-RjASLfqquwPSdoTB3rH_H3b_zEOShP9u2Gjyq12oel-2mWRDWYQ7kLcRj-RMBrPqd-GKvCGD3dcI",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAOqqM2JYvRWujoxwtB_hCQH5JlGD7D9Jzv65DnxaRcqo8Hf1u8bhi14z5v7Szmya-p1QAn_BKL2VocMtdul4i8ASl1YnCmVw13Wx4EXX_pHiMtr9wNx3KfPkRXO_PtnisA95ImtSdD6LoTlfC0Q0iPVmmOcMx_JGWMNYqeay8RXLnpzKRr94PSyKZHOFKFCrwqIfEq1n4Yz5NYOb9hdt9EJfZ-ikwkQRE4mT1GPL6e1Qe_lV4Nk5986GQhGO1CQVRFrYryhGuAPefJ",
    ];

    const chosenImg = randomImgUrls[Math.floor(Math.random() * randomImgUrls.length)];

    const generatedExpedition: Expedition = {
      id: `generated-${randomId}`,
      title: newLog.title.toUpperCase(),
      description: newLog.notes || `Discovered near ${newLog.subtitle}. Environmental records checked.`,
      category: newLog.category,
      tag: "tracking",
      date: newLog.date,
      species: "Taxon tracking active",
      image: chosenImg,
      location: newLog.subtitle,
    };

    setExpeditions([generatedExpedition, ...expeditions]);
  };

  const handleDeleteLog = (id: string) => {
    setAdminLogs(adminLogs.filter((log) => log.id !== id));
  };

  // Newsletter Signup Handler
  const handleEmailSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailSignup) return;
    setSignupSuccess(true);
    setTimeout(() => {
      setEmailSignup("");
      setSignupSuccess(false);
    }, 2500);
  };

  // Contact Form submit
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail) return;

    const freshInquiry: Inquiry = {
      id: `inq-${Date.now().toString().slice(-4)}`,
      agentName: contactName,
      email: contactEmail,
      eNumber: contactENumber || undefined,
      interests: contactInterests,
      message: contactMessage || "No additional logs provided.",
      date: new Date().toISOString().split("T")[0],
    };

    setInquiries([freshInquiry, ...inquiries]);
    setContactFeedback(true);
    setTimeout(() => {
      setContactName("");
      setContactEmail("");
      setContactENumber("");
      setContactMessage("");
      setContactInterests(["TRACKING"]);
      setContactFeedback(false);
    }, 2800);
  };

  const toggleInterest = (interest: string) => {
    if (contactInterests.includes(interest)) {
      setContactInterests(contactInterests.filter((i) => i !== interest));
    } else {
      setContactInterests([...contactInterests, interest]);
    }
  };

  // Carousel slide handlers
  const slideNext = () => {
    setSliderIndex((prev) => (prev + 1) % recentExpeditions.length);
  };

  const slidePrev = () => {
    setSliderIndex((prev) => (prev - 1 + recentExpeditions.length) % recentExpeditions.length);
  };

  return (
    <div className="bg-brand-bg text-brand-neutral font-sans selection:bg-brand-secondary-container selection:text-brand-neutral min-h-screen flex flex-col relative overflow-x-hidden">
      {/* Dynamic tactile noise filter overlay */}
      <div className="grain-overlay" />

      {/* Primary header nav */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onSearch={setSearchQuery}
        onRegisterClick={handleRegisterCTA}
        clubLogo={clubLogo}
      />

      {/* Main Container */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {/* 1. HOME TAB */}
          {activeTab === "home" && (
            <motion.div
              key="home-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {/* Hero showcase */}
              <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden py-16 border-b-4 border-brand-neutral">
                {/* Genuine WebGL background */}
                <InteractiveShader />

                <div className="relative z-10 max-w-4xl px-4 flex flex-col items-center">
                  {/* Circular Logo Upload Zone */}
                  <div className="relative mb-6 group">
                    {isAdminLoggedIn ? (
                      <>
                        <label
                          htmlFor="club-logo-file-picker"
                          className="block relative w-32 h-32 rounded-full border-4 border-brand-neutral bg-white overflow-hidden cursor-pointer shadow-[6px_6px_0px_0px_rgba(40,24,11,1)] transition-all duration-300 hover:scale-105 active:translate-y-1 active:shadow-none hover:shadow-[8px_8px_0px_0px_rgba(40,24,11,1)]"
                        >
                          {clubLogo ? (
                            <img
                              src={clubLogo}
                              alt="ESU Wildlife Club Logo"
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:brightness-90"
                            />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center p-3 bg-zinc-50 border-dashed border-2 border-brand-outline rounded-full select-none text-center">
                              <Compass className="w-8 h-8 text-brand-secondary animate-pulse" />
                              <span className="font-mono text-[9px] font-bold text-brand-neutral uppercase tracking-tighter mt-1">
                                CLUB LOGO
                              </span>
                            </div>
                          )}
                          
                          {/* Hover overlay text */}
                          <div className="absolute inset-x-0 bottom-0 bg-brand-primary/80 text-white font-mono text-[9px] font-bold uppercase tracking-wider py-1.5 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            Upload Logo
                          </div>
                        </label>
                        <input
                          id="club-logo-file-picker"
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onload = (event) => {
                                const result = event.target?.result as string;
                                setClubLogo(result);
                                localStorage.setItem("esu_club_logo", result);
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                          className="hidden"
                        />
                        
                        {/* Reset button inside home page if logo exists */}
                        {clubLogo && (
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              if (confirm("Reset club logo to default?")) {
                                setClubLogo(null);
                                localStorage.removeItem("esu_club_logo");
                              }
                            }}
                            className="absolute -top-1 -right-1 bg-red-600 text-white p-1 rounded-full border border-brand-neutral hover:bg-red-700 transition-all cursor-pointer shadow-[2px_2px_0px_0px_rgba(40,24,11,1)]"
                            title="Remove custom logo"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </>
                    ) : (
                      <div className="block relative w-32 h-32 rounded-full border-4 border-brand-neutral bg-white overflow-hidden shadow-[6px_6px_0px_0px_rgba(40,24,11,1)]">
                        {clubLogo ? (
                          <img
                            src={clubLogo}
                            alt="ESU Wildlife Club Logo"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center p-3 bg-zinc-50 border-dashed border-2 border-brand-outline rounded-full select-none text-center">
                            <Compass className="w-8 h-8 text-brand-secondary" />
                            <span className="font-mono text-[9px] font-bold text-brand-neutral uppercase tracking-tighter mt-1">
                              ESU WILDLIFE
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="inline-block bg-brand-primary-container text-zinc-100 px-4 py-1.5 mb-6 border-2 border-brand-neutral rounded-sm transform -rotate-1 shadow-[2px_2px_0px_0px_rgba(40,24,11,1)]"
                  >
                    <span className="font-mono text-xs font-bold tracking-widest uppercase">
                      Now Recruiting for Fall
                    </span>
                  </motion.div>

                  <h1 className="font-display text-5xl md:text-7xl text-brand-primary mb-6 leading-none uppercase tracking-normal">
                    ESU WILDLIFE <br /> JOURNEY
                  </h1>

                  <p className="font-sans text-base md:text-lg text-brand-neutral max-w-2xl mx-auto mb-10 font-bold opacity-90 leading-relaxed">
                    Step into the raw beauty of the untamed world. We are a collective of
                    explorers, photographers, and biologists dedicated to tracking and protecting
                    Earth's most resilient species.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
                    <button
                      onClick={handleRegisterCTA}
                      className="bg-brand-secondary-container text-brand-neutral font-display text-lg px-8 py-4 border-4 border-brand-neutral shadow-[4px_4px_0px_0px_rgba(40,24,11,1)] hover:translate-y-[-3px] hover:shadow-[7px_7px_0px_0px_rgba(40,24,11,1)] transition-all active:translate-y-[1px] active:shadow-none flex items-center gap-3 cursor-pointer"
                    >
                      <span>Join the Pack</span>
                      <ArrowRight className="w-5 h-5 text-brand-neutral stroke-[2.5]" />
                    </button>

                    <button
                      onClick={handleScrollToExplore}
                      className="bg-white hover:bg-brand-surface-card text-brand-neutral font-mono font-bold text-sm px-6 py-4 border-2 border-brand-neutral hover:border-brand-neutral transition-all cursor-pointer"
                    >
                      View Expeditions
                    </button>
                  </div>
                </div>

                {/* Animated Bounce Scroll Trigger */}
                <div
                  onClick={handleScrollToExplore}
                  className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer opacity-80 hover:opacity-100 transition-opacity"
                >
                  <ChevronDown className="w-8 h-8 text-brand-primary stroke-[2.5]" />
                </div>
              </section>

              {/* Stats Strip ticker ribbon */}
              <section className="bg-brand-neutral text-white py-6 border-y-4 border-brand-secondary overflow-hidden">
                <div className="flex whitespace-nowrap gap-12 items-center animate-marquee">
                  {[...Array(3)].map((_, i) => (
                    <React.Fragment key={i}>
                      <div className="flex items-center gap-4 px-4">
                        <span className="font-display text-2xl text-brand-secondary-container">
                          45+
                        </span>
                        <span className="font-mono font-bold text-xs uppercase tracking-wider">
                          Active Expeditions
                        </span>
                      </div>
                      <div className="w-3 h-3 bg-brand-secondary transform rotate-45 shrink-0" />
                      <div className="flex items-center gap-4 px-4">
                        <span className="font-display text-2xl text-brand-secondary-container">
                          1200+
                        </span>
                        <span className="font-mono font-bold text-xs uppercase tracking-wider">
                          Wildlife Logs Recorded
                        </span>
                      </div>
                      <div className="w-3 h-3 bg-brand-secondary transform rotate-45 shrink-0" />
                      <div className="flex items-center gap-4 px-4">
                        <span className="font-display text-2xl text-brand-secondary-container">
                          12
                        </span>
                        <span className="font-mono font-bold text-xs uppercase tracking-wider">
                          Protected Zones Managed
                        </span>
                      </div>
                      <div className="w-3 h-3 bg-brand-secondary transform rotate-45 shrink-0" />
                    </React.Fragment>
                  ))}
                </div>
              </section>

              {/* Grid Expeditions Deck */}
              <section
                id="featured-section"
                className="py-24 px-6 md:px-10 max-w-[1280px] mx-auto paper-texture"
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
                  <div className="max-w-xl">
                    <div className="flex items-center gap-2 text-brand-secondary mb-3">
                      <Compass className="w-5 h-5 text-brand-secondary stroke-[2.5]" />
                      <span className="font-mono font-bold text-xs uppercase tracking-widest">
                        Field Reports
                      </span>
                    </div>
                    <h2 className="font-display text-3xl md:text-5xl text-brand-neutral leading-none uppercase">
                      FEATURED EXPEDITIONS
                    </h2>
                  </div>
                  <button
                    onClick={() => setActiveTab("blog")}
                    className="flex items-center gap-2 font-mono font-bold text-xs text-brand-neutral-variant hover:text-brand-secondary hover:underline transition-colors uppercase cursor-pointer"
                  >
                    <span>View All Logs</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {searchQuery && (
                  <div className="mb-8 font-mono text-xs text-brand-neutral bg-brand-surface-card px-4 py-2 border-2 border-brand-neutral inline-block">
                    Filtered {filteredExpeditions.length} expeditions matching "{searchQuery}"
                  </div>
                )}

                {/* Expedition Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {filteredExpeditions.map((exp, idx) => (
                    <article
                      key={exp.id}
                      className={`bg-white border-2 border-brand-neutral brutal-shadow brutal-shadow-hover rounded-sm flex flex-col overflow-hidden ${
                        idx === 1 ? "md:translate-y-8" : ""
                      }`}
                    >
                      <div className="relative h-64 overflow-hidden border-b-2 border-brand-neutral">
                        <img
                          src={exp.image}
                          alt={exp.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105 organic-clip"
                        />
                        <div className="absolute top-4 left-4 bg-brand-secondary-container text-brand-neutral px-3 py-1 border-2 border-brand-neutral font-mono font-bold text-xxs shadow-[2px_2px_0px_0px_rgba(40,24,11,1)]">
                          {exp.category}
                        </div>
                      </div>

                      <div className="p-6 md:p-8 flex-grow flex flex-col">
                        <div className="flex items-center gap-2 text-brand-neutral-variant mb-3 font-mono text-xs">
                          <Calendar className="w-3.5 h-3.5 text-brand-secondary" />
                          <span>{exp.date}</span>
                        </div>
                        <h3 className="font-display text-xl text-brand-neutral mb-3 leading-tight uppercase hover:text-brand-secondary transition-colors">
                          {exp.title}
                        </h3>
                        <p className="font-sans text-sm text-brand-neutral-variant leading-relaxed mb-6 flex-grow line-clamp-3">
                          {exp.description}
                        </p>
                        <div className="flex flex-wrap gap-2 pt-2 border-t border-zinc-100">
                          <span className="bg-brand-surface-card text-brand-neutral px-2.5 py-0.5 border border-brand-neutral text-[10px] font-mono font-bold uppercase tracking-wider rounded-xs">
                            {exp.species}
                          </span>
                          <span className="bg-emerald-100 text-emerald-900 border border-emerald-500 px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider rounded-xs">
                            Active Sync
                          </span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              {/* Call-to-action Become operative */}
              <section className="bg-brand-primary text-white py-24 px-6">
                <div className="max-w-4xl mx-auto border-4 border-brand-secondary p-8 md:p-12 relative overflow-hidden bg-brand-primary-container shadow-[6px_6px_0px_0px_#28180b]">
                  {/* Decorative faint animal print icon */}
                  <div className="absolute -right-16 -bottom-16 opacity-10 transform rotate-12 select-none pointer-events-none">
                    <Compass className="w-80 h-80 text-white" />
                  </div>

                  <div className="relative z-10 text-center max-w-2xl mx-auto flex flex-col items-center">
                    <h2 className="font-display text-2xl md:text-4xl text-white mb-4 leading-tight uppercase">
                      BECOME A FIELD OPERATIVE
                    </h2>
                    <p className="font-sans text-zinc-300 text-sm md:text-base mb-8 leading-relaxed">
                      Join our digital field guide program. Get exclusive access to GPS coordinates, seasonal migration alerts, and priority registration for our monthly field treks.
                    </p>
                    <button
                      onClick={handleRegisterCTA}
                      className="bg-brand-secondary-container hover:bg-yellow-400 text-brand-neutral font-display text-base px-8 py-4 border-2 border-brand-neutral rounded shadow-[4px_4px_0px_0px_#28180b] hover:translate-y-[-2px] transition-all cursor-pointer"
                    >
                      REGISTER NOW
                    </button>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {/* 2. BLOG TAB */}
          {activeTab === "blog" && (
            <motion.div
              key="blog-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="py-12 md:py-16 px-4 md:px-10 max-w-[1280px] mx-auto paper-texture"
            >
              {/* Header block */}
              <header className="mb-14 border-b-2 border-brand-neutral pb-8">
                <div className="inline-block mb-3 bg-brand-primary text-white px-3 py-1 rounded-xs font-mono text-[10px] uppercase font-bold tracking-widest shadow-[2px_2px_0px_0px_rgba(40,24,11,1)]">
                  DISPATCH FROM THE WILDERNESS
                </div>
                <h1 className="font-display text-4xl md:text-6xl text-brand-neutral mb-4 uppercase leading-none">
                  THE FIELD NOTES
                </h1>
                <p className="font-sans text-sm md:text-base text-brand-neutral-variant max-w-2xl border-l-4 border-brand-secondary pl-4 py-1 italic leading-relaxed">
                  A documented chronology of expeditions, rare sightings, and ecological breakthroughs recorded by our field researchers and club members.
                </p>
              </header>

              {/* Snap Slider Horizon panel */}
              <div className="mb-20">
                <div className="flex justify-between items-end mb-6">
                  <h2 className="font-display text-xl md:text-2xl text-brand-primary uppercase">
                    Recent Expeditions
                  </h2>
                  <div className="flex gap-2">
                    <button
                      onClick={slidePrev}
                      className="p-1.5 border-2 border-brand-neutral rounded-full bg-white hover:bg-brand-surface-card hover:translate-x-[-1px] transition-all cursor-pointer"
                      title="Previous Slide"
                    >
                      <ArrowLeft className="w-4 h-4 text-brand-neutral" />
                    </button>
                    <button
                      onClick={slideNext}
                      className="p-1.5 border-2 border-brand-neutral rounded-full bg-white hover:bg-brand-surface-card hover:translate-x-[1px] transition-all cursor-pointer"
                      title="Next Slide"
                    >
                      <ArrowRight className="w-4 h-4 text-brand-neutral" />
                    </button>
                  </div>
                </div>

                {/* Simulated Swipe Slider view */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 transition-all duration-300">
                  {recentExpeditions.map((item, idx) => {
                    // Cyclic shifting simulator to center or color activate based on slide pointer
                    const isFocus = idx === sliderIndex;
                    return (
                      <div
                        key={item.id}
                        className={`group cursor-pointer border-2 border-brand-neutral rounded-sm p-4 bg-white transition-all duration-300 ${
                          isFocus ? "shadow-[4px_4px_0px_0px_#7d5800]" : "opacity-80 scale-95"
                        }`}
                        onClick={() => {
                          setSliderIndex(idx);
                          // Open corresponding blog detail if matched
                          const matchedBlog = blogPosts.find((b) =>
                            b.title.toLowerCase().includes(item.title.split(":")[0].toLowerCase())
                          );
                          if (matchedBlog) setSelectedPost(matchedBlog);
                        }}
                      >
                        <div className="relative mb-4 overflow-hidden border-2 border-brand-neutral rounded shadow-[2px_2px_0px_0px_rgba(40,24,11,1)]">
                          <img
                            src={item.image}
                            alt={item.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute top-2 left-2 bg-brand-primary text-white font-mono text-[10px] font-bold px-2.5 py-0.5 border border-brand-neutral">
                            {item.date}
                          </div>
                        </div>
                        <h3 className="font-display text-lg text-brand-neutral mb-1 hover:text-brand-secondary transition-colors uppercase leading-tight">
                          {item.title}
                        </h3>
                        <p className="font-sans text-xs text-brand-neutral-variant line-clamp-2 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Main feed cards split deck */}
              <section className="mb-20">
                <div className="flex items-center gap-2 mb-10 border-b border-zinc-200 pb-2">
                  <BookOpen className="w-5 h-5 text-brand-secondary" />
                  <h2 className="font-display text-2xl text-brand-primary uppercase tracking-wide">
                    ALL RECENT DISPATCHES
                  </h2>
                </div>

                {searchQuery && (
                  <div className="mb-8 font-mono text-xs text-brand-neutral bg-brand-surface-card px-4 py-2 border-2 border-brand-neutral inline-block rounded-xs">
                    Filtered {filteredBlogPosts.length} post dispatches matching "{searchQuery}"
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                  {filteredBlogPosts.map((post) => (
                    <article
                      key={post.id}
                      className="bg-brand-surface-card border-2 border-brand-neutral p-5 brutal-shadow brutal-shadow-hover rounded-sm flex flex-col justify-between"
                    >
                      <div className="relative -mt-10 mb-5 border-2 border-brand-neutral rounded overflow-hidden shadow-[4px_4px_0px_0px_rgba(40,24,11,1)]">
                        <img
                          src={post.image}
                          alt={post.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-48 object-cover torn-edge"
                        />
                      </div>

                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[9px] font-bold tracking-wider uppercase border border-brand-neutral-variant px-2 py-0.5 text-brand-neutral-variant rounded-xs bg-white"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <h3 className="font-display text-xl text-brand-neutral mb-3 uppercase leading-tight">
                        {post.title}
                      </h3>

                      <p className="font-sans text-xs text-brand-neutral-variant leading-relaxed mb-6 flex-grow line-clamp-3">
                        {post.excerpt}
                      </p>

                      <button
                        onClick={() => setSelectedPost(post)}
                        className="w-full bg-brand-secondary text-white font-mono font-bold text-xs uppercase py-2.5 border-2 border-brand-neutral rounded hover:bg-brand-primary hover:text-white transition-colors tracking-widest cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <span>Read More</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </article>
                  ))}
                </div>
              </section>

              {/* Newsletter subscribe block */}
              <section className="bg-brand-primary text-white border-4 border-brand-secondary p-8 md:p-12 relative overflow-hidden shadow-[4px_4px_0px_0px_rgba(40,24,11,1)]">
                <div className="absolute top-0 right-0 w-64 h-full bg-brand-secondary/10 -rotate-12 translate-x-12 translate-y-8 select-none pointer-events-none" />
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 justify-between">
                  <div className="md:w-3/5 text-center md:text-left">
                    <h2 className="font-display text-2xl md:text-3xl text-white mb-3">
                      GET THE FIELD NOTES IN YOUR INBOX.
                    </h2>
                    <p className="font-sans text-zinc-300 text-sm">
                      Weekly updates on wildlife sightings, club events, and equipment reviews. Join
                      the 5,000+ members already tracking the untamed.
                    </p>
                  </div>
                  <div className="md:w-2/5 w-full flex flex-col gap-3">
                    {signupSuccess ? (
                      <div className="bg-brand-primary-container p-4 border-2 border-brand-secondary-container text-center rounded text-brand-secondary-container font-mono text-xs font-bold animate-pulse">
                        CONFIRMED: ADDED TO TELEMETRY STREAM
                      </div>
                    ) : (
                      <form onSubmit={handleEmailSignup} className="flex flex-col gap-3.5">
                        <input
                          required
                          type="email"
                          placeholder="YOUR EMAIL ADDRESS"
                          value={emailSignup}
                          onChange={(e) => setEmailSignup(e.target.value)}
                          className="bg-brand-primary-container border-2 border-brand-outline hover:border-brand-secondary-container p-4 text-white text-xs font-mono font-bold uppercase rounded placeholder:text-zinc-500 focus:outline-none focus:border-brand-secondary-container"
                        />
                        <button
                          type="submit"
                          className="bg-brand-secondary-container hover:bg-yellow-400 text-brand-neutral font-display text-base py-4 border-2 border-brand-neutral rounded brutal-shadow hover:translate-y-[-1px] transition-all uppercase cursor-pointer"
                        >
                          Join the Pack
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {/* 3. ADMIN TAB */}
          {activeTab === "admin" && (
            <motion.div
              key="admin-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="py-12 md:py-16 px-4 md:px-10 max-w-[1280px] mx-auto"
            >
              {!isAdminLoggedIn ? (
                <div className="max-w-md mx-auto my-12 bg-white border-4 border-brand-neutral brutal-shadow p-6 md:p-8 rounded-sm animate-in fade-in duration-200">
                  <div className="flex items-center gap-3 border-b-2 border-brand-neutral pb-4 mb-6">
                    <Activity className="w-6 h-6 text-brand-secondary animate-pulse" />
                    <div>
                      <h2 className="font-display text-2xl text-brand-neutral uppercase leading-none">
                        ADMIN GATEWAY
                      </h2>
                      <p className="font-mono text-[9px] font-bold text-zinc-500 uppercase mt-1">
                        Secure Station Authorization Protocol
                      </p>
                    </div>
                  </div>

                  {loginError && (
                    <div className="bg-red-50 border-2 border-red-700 text-red-900 p-3 mb-6 font-mono text-xs font-bold flex gap-2">
                      <AlertTriangle className="w-5 h-5 text-red-700 shrink-0" />
                      <div>{loginError}</div>
                    </div>
                  )}

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (emailInput.trim() === "esu.wildlife@gmail.com" && passwordInput === "esu.wildlife") {
                        setIsAdminLoggedIn(true);
                        setLoginError("");
                        sessionStorage.setItem("esu_admin_auth", "true");
                      } else {
                        setLoginError("AUTHENTICATION FAILURE: Access Denied. Verify credentials.");
                      }
                    }}
                    className="flex flex-col gap-5"
                  >
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono font-bold text-xs uppercase text-brand-neutral flex items-center gap-1">
                        <User className="w-3.5 h-3.5 text-[#7d5800]" />
                        <span>Admin Email</span>
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="esu.wildlife@gmail.com"
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        className="bg-white border-2 border-brand-neutral p-3 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-brand-secondary rounded-sm"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono font-bold text-xs uppercase text-brand-neutral flex items-center gap-1">
                        <Activity className="w-3.5 h-3.5 text-[#7d5800]" />
                        <span>Passkey</span>
                      </label>
                      <input
                        required
                        type="password"
                        placeholder="••••••••"
                        value={passwordInput}
                        onChange={(e) => setPasswordInput(e.target.value)}
                        className="bg-white border-2 border-brand-neutral p-3 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-brand-secondary rounded-sm"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-brand-primary text-white font-display text-base py-4 rounded border-2 border-brand-neutral brutal-shadow hover:translate-y-[-1px] transition-all uppercase cursor-pointer"
                    >
                      Authenticate Command
                    </button>
                  </form>
                </div>
              ) : (
                <div className="flex flex-col md:flex-row gap-8">
                  {/* Sidebar navigation list */}
                  <aside className="w-full md:w-64 flex flex-col gap-5 shrink-0">
                    <div className="bg-brand-surface-card border-2 border-brand-neutral p-5 shadow-[4px_4px_0px_0px_rgba(40,24,11,1)]">
                      <h3 className="font-display text-xl text-brand-neutral mb-5 border-b-2 border-brand-neutral pb-2">
                        COMMAND
                      </h3>
                      <nav className="flex flex-col gap-2.5">
                        <button
                          onClick={() => setAdminView("dashboard")}
                          className={`flex items-center gap-3 p-3 w-full font-mono text-xs font-bold border-2 transition-all cursor-pointer text-left ${
                            adminView === "dashboard"
                              ? "bg-brand-primary text-white border-brand-neutral shadow-[2px_2px_0px_0px_rgba(40,24,11,1)]"
                              : "border-transparent bg-transparent hover:bg-brand-surface-container"
                          }`}
                        >
                          <LayoutDashboard className="w-4 h-4" />
                          <span>Dashboard logs</span>
                        </button>

                        <button
                          onClick={() => setIsUploadModalOpen(true)}
                          className="flex items-center gap-3 p-3 w-full font-mono text-xs font-bold border-2 border-transparent bg-transparent hover:bg-brand-surface-container hover:translate-x-1 duration-200 transition-all cursor-pointer text-left"
                        >
                          <PlusSquare className="w-4 h-4 text-brand-secondary" />
                          <span>New Post</span>
                        </button>

                        <button
                          onClick={() => setAdminView("inquiries")}
                          className={`flex items-center gap-3 p-3 w-full font-mono text-xs font-bold border-2 transition-all cursor-pointer text-left ${
                            adminView === "inquiries"
                              ? "bg-brand-primary text-white border-brand-neutral shadow-[2px_2px_0px_0px_rgba(40,24,11,1)]"
                              : "border-transparent bg-transparent hover:bg-brand-surface-container"
                          }`}
                        >
                          <FileText className="w-4 h-4" />
                          <span>Inquiries Log ({inquiries.length})</span>
                        </button>

                        <div className="my-2 border-t border-zinc-200" />

                        <button
                          onClick={() => {
                            setIsAdminLoggedIn(false);
                            sessionStorage.removeItem("esu_admin_auth");
                            setEmailInput("");
                            setPasswordInput("");
                            setActiveTab("home");
                          }}
                          className="flex items-center gap-3 p-3 w-full font-mono text-xs font-bold text-red-700 bg-red-50 hover:bg-red-100 rounded-sm cursor-pointer text-left"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Exit Admin</span>
                        </button>
                      </nav>
                </div>

                {/* Left Side contextual status indicator */}
                <div className="bg-brand-tertiary-container text-white p-5 border-2 border-brand-neutral shadow-[4px_4px_0px_0px_rgba(40,24,11,1)]">
                  <p className="font-mono font-bold text-[10px] uppercase text-zinc-300 tracking-wider mb-2">
                    System Telemetry
                  </p>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-2.5 h-2.5 bg-brand-secondary-container rounded-full animate-ping shrink-0" />
                    <span className="font-mono text-xs font-bold">System Online</span>
                  </div>
                  <p className="font-sans text-xs opacity-90 italic">
                    "The wild waits for no one. Keep the logs updated."
                  </p>
                </div>
              </aside>

              {/* Main log dynamic viewport content */}
              <div className="flex-1 flex flex-col gap-8">
                {/* Dashboard logs view */}
                {adminView === "dashboard" && (
                  <div className="flex flex-col gap-8">
                    {/* Header bar area */}
                    <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-zinc-200 pb-4">
                      <div>
                        <h1 className="font-display text-4xl md:text-5xl text-brand-neutral leading-none tracking-tight">
                          WILDLIFE <br /> LOGS
                        </h1>
                        <p className="font-sans text-sm text-brand-neutral-variant mt-2 max-w-xl">
                          Central command for ESU field expeditions and taxonomic observations.
                        </p>
                      </div>
                      <button
                        onClick={() => setIsUploadModalOpen(true)}
                        className="w-full md:w-auto flex items-center justify-center gap-2 bg-brand-secondary-container text-brand-neutral px-6 py-3.5 border-2 border-brand-neutral font-display text-sm rounded brutal-shadow hover:translate-y-[-2px] transition-all cursor-pointer"
                      >
                        <Upload className="w-4 h-4 stroke-[2.5]" />
                        <span>UPLOAD NEW JOURNEY</span>
                      </button>
                    </header>

                    {/* Recent expeditions table panel */}
                    <div className="bg-white border-2 border-brand-neutral shadow-[4px_4px_0px_0px_rgba(40,24,11,1)] overflow-hidden rounded-sm">
                      <div className="p-4 md:p-5 bg-brand-surface-container-highest border-b-2 border-brand-neutral flex justify-between items-center">
                        <h2 className="font-display text-lg text-brand-neutral">
                          RECENT EXPEDITIONS
                        </h2>
                        <span className="font-mono text-[10px] font-bold bg-brand-primary text-white px-3 py-1 border border-brand-neutral">
                          {adminLogs.length} TOTAL
                        </span>
                      </div>

                      <div className="overflow-x-auto no-scrollbar">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-brand-surface-container-low border-b-2 border-brand-neutral text-brand-neutral-variant">
                              <th className="p-4 font-mono font-bold text-xs uppercase">ID</th>
                              <th className="p-4 font-mono font-bold text-xs uppercase">
                                Journey Title
                              </th>
                              <th className="p-4 font-mono font-bold text-xs uppercase">Category</th>
                              <th className="p-4 font-mono font-bold text-xs uppercase">Date</th>
                              <th className="p-4 font-mono font-bold text-xs uppercase text-right">
                                Actions
                              </th>
                            </tr>
                          </thead>
                          <tbody className="font-sans text-sm">
                            {adminLogs.map((log) => (
                              <tr
                                key={log.id}
                                className="border-b border-zinc-200 hover:bg-brand-surface-card/60 transition-colors duration-150"
                              >
                                <td className="p-4 font-mono font-bold text-brand-neutral">
                                  #{log.id}
                                </td>
                                <td className="p-4">
                                  <div className="font-bold text-brand-neutral">{log.title}</div>
                                  <div className="text-[11px] text-brand-neutral-variant">
                                    {log.subtitle}
                                  </div>
                                </td>
                                <td className="p-4">
                                  <span className="px-2.5 py-0.5 bg-brand-surface-card text-brand-neutral text-[10px] font-mono font-bold border border-brand-neutral rounded-xs">
                                    {log.category}
                                  </span>
                                </td>
                                <td className="p-4 text-xs text-brand-neutral-variant">
                                  {log.date}
                                </td>
                                <td className="p-4 text-right">
                                  <div className="flex justify-end gap-1.5">
                                    <button
                                      title="Edit Note"
                                      onClick={() => {
                                        const noteUpdate = prompt(
                                          "Update notes for " + log.title + ":",
                                          log.notes
                                        );
                                        if (noteUpdate) {
                                          setAdminLogs(
                                            adminLogs.map((l) =>
                                              l.id === log.id ? { ...l, notes: noteUpdate } : l
                                            )
                                          );
                                        }
                                      }}
                                      className="p-1.5 hover:bg-zinc-100 text-brand-neutral border border-brand-neutral rounded bg-white cursor-pointer"
                                    >
                                      <Edit2 className="w-3.5 h-3.5" />
                                    </button>

                                    <button
                                      title="View blog Detail placeholder"
                                      onClick={() => {
                                        alert(
                                          `Field Observation Note Book ID: #${log.id}\nTitle: ${log.title}\nSubtitle: ${log.subtitle}\nReported notes:\n"${log.notes}"`
                                        );
                                      }}
                                      className="p-1.5 hover:bg-zinc-100 text-brand-neutral border border-brand-neutral rounded bg-white cursor-pointer"
                                    >
                                      <Eye className="w-3.5 h-3.5" />
                                    </button>

                                    <button
                                      title="Delete Log"
                                      onClick={() => handleDeleteLog(log.id)}
                                      className="p-1.5 hover:bg-red-100 text-red-700 border border-brand-neutral rounded bg-white cursor-pointer"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Bento stats grid panels */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {/* Growth Bar layout */}
                      <div className="bg-brand-surface-container p-5 border-2 border-brand-neutral shadow-[4px_4px_0px_0px_rgba(40,24,11,1)] flex flex-col justify-between rounded-sm">
                        <div className="flex justify-between items-start mb-3">
                          <h4 className="font-display text-base text-brand-neutral uppercase">
                            GROWTH
                          </h4>
                          <span className="font-mono text-xs font-bold text-brand-neutral">
                            +12% wk
                          </span>
                        </div>
                        {/* Interactive mini histogram segments */}
                        <div className="h-28 flex items-end gap-3 pt-4 border-b border-brand-neutral/25">
                          <div
                            className="w-full bg-brand-primary rounded-xs transition-all duration-500 hover:opacity-80 cursor-pointer"
                            style={{ height: "40%" }}
                            title="May Contribution: 40"
                          />
                          <div
                            className="w-full bg-brand-primary rounded-xs transition-all duration-500 hover:opacity-80 cursor-pointer"
                            style={{ height: "65%" }}
                            title="June Wk1: 65"
                          />
                          <div
                            className="w-full bg-brand-primary rounded-xs transition-all duration-500 hover:opacity-80 cursor-pointer"
                            style={{ height: "55%" }}
                            title="June Wk2: 55"
                          />
                          <div
                            className="w-full bg-brand-primary rounded-xs transition-all duration-500 hover:opacity-80 cursor-pointer"
                            style={{ height: "80%" }}
                            title="June Wk3: 84"
                          />
                          <div
                            className="w-full bg-brand-secondary-container rounded-xs transition-all duration-500 hover:brightness-105 cursor-pointer border border-brand-neutral"
                            style={{ height: "95%" }}
                            title="Current Tracking: 120"
                          />
                        </div>
                        <p className="mt-3 font-mono font-bold text-xxs text-brand-neutral uppercase">
                          +12% Contribution this week
                        </p>
                      </div>

                      {/* Field Alert block */}
                      <div className="md:col-span-2 bg-brand-neutral text-white p-5 border-2 border-brand-neutral shadow-[4px_4px_0px_0px_rgba(40,24,11,1)] flex flex-col justify-between rounded-sm">
                        <div className="flex items-center gap-2 mb-3">
                          <AlertTriangle className="w-5 h-5 text-brand-secondary-container" />
                          <h4 className="font-display text-base uppercase text-brand-secondary-container tracking-wider">
                            Field Alert
                          </h4>
                        </div>
                        <p className="font-sans text-xs md:text-sm text-zinc-300 leading-relaxed mb-6">
                          Heavy activity reported in Zone 4. Update core coordinates for the Grizzly
                          tracking project to ensure field safety protocols remain enforced.
                        </p>
                        <div className="flex items-center gap-4 pt-1">
                          <button className="bg-brand-secondary text-white px-3 py-1.5 font-mono font-bold text-xxs border border-white uppercase tracking-wider rounded-xs">
                            HIGH PRIORITY
                          </button>
                          <a
                            href="#review-logs"
                            onClick={(e) => {
                              e.preventDefault();
                              alert(
                                "Redirecting to security telemetry. Wilderness clearance Level 3 active."
                              );
                            }}
                            className="font-mono font-bold text-xxs text-brand-secondary-container hover:underline"
                          >
                            Review Logs →
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Inquiries Log list */}
                {adminView === "inquiries" && (
                  <div className="bg-white border-2 border-brand-neutral shadow-[4px_4px_0px_0px_rgba(40,24,11,1)] rounded-sm p-6">
                    <header className="border-b border-zinc-200 pb-3 mb-6">
                      <h2 className="font-display text-xl text-brand-neutral uppercase">
                        AGENT SUBMISSIONS ({inquiries.length})
                      </h2>
                      <p className="font-sans text-xs text-brand-neutral-variant">
                        Secure ledger of volunteer registrations and coordinates inquiries.
                      </p>
                    </header>

                    {inquiries.length === 0 ? (
                      <div className="py-12 text-center flex flex-col items-center justify-center gap-3">
                        <Compass className="w-10 h-10 text-brand-neutral opacity-30 animate-spin" />
                        <p className="font-sans text-xs text-brand-neutral-variant uppercase tracking-wider">
                          No inquiries recorded in this session.
                        </p>
                        <button
                          onClick={() => setActiveTab("contact")}
                          className="mt-2 bg-brand-primary text-white px-4 py-2 font-mono text-xs font-bold"
                        >
                          Submit Test report
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-4">
                        {inquiries.map((inq) => (
                          <div
                            key={inq.id}
                            className="bg-brand-surface-card p-4 border-2 border-brand-neutral relative"
                          >
                            <span className="absolute top-4 right-4 bg-yellow-100 text-brand-secondary border border-brand-secondary font-mono text-[9px] font-bold px-2 py-0.5">
                              ID: {inq.id}
                            </span>
                            <div className="font-display text-base text-brand-neutral uppercase mb-1">
                              {inq.agentName}
                            </div>
                            <div className="font-mono text-xxs text-brand-neutral-variant mb-2">
                              {inq.email} | Submitted: {inq.date} {inq.eNumber ? `| E-Number: ${inq.eNumber}` : ""}
                            </div>
                            <div className="flex flex-wrap gap-1 mb-3">
                              {inq.interests.map((i) => (
                                <span
                                  key={i}
                                  className="bg-zinc-100 text-zinc-800 font-mono text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 border border-zinc-300"
                                >
                                  {i}
                                </span>
                              ))}
                            </div>
                            <div className="bg-white p-3 border border-zinc-300 font-mono text-xs text-brand-neutral rounded">
                              "{inq.message}"
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </motion.div>
      )}

          {/* 4. CONTACT TAB */}
          {activeTab === "contact" && (
            <motion.div
              key="contact-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="py-12 md:py-16 px-4 md:px-10 max-w-[1280px] mx-auto flex flex-col lg:flex-row gap-8 relative overflow-hidden"
              id="contact-section"
            >
              {/* Absolutes for organic feel */}
              <div className="absolute top-40 -right-20 w-80 h-80 bg-brand-primary/5 organic-blob -z-10 rotate-12 select-none pointer-events-none" />
              <div className="absolute bottom-20 -left-20 w-[420px] h-[420px] bg-brand-secondary/5 organic-blob -z-10 -rotate-6 select-none pointer-events-none" />

              {/* Inquiry form col */}
              <div className="flex-1 flex flex-col gap-8">
                <header>
                  <h1 className="font-display text-4xl md:text-5xl text-brand-neutral uppercase leading-none mb-4">
                    JOIN THE EXPEDITION
                  </h1>
                  <p className="font-sans text-xs md:text-sm text-brand-neutral-variant italic max-w-xl pl-4 border-l-4 border-brand-secondary">
                    "In the end we will conserve only what we love; we will love only what we
                    understand; and we will understand only what we are taught."
                  </p>
                </header>

                <div className="bg-white border-2 border-brand-neutral shadow-[4px_4px_0px_0px_rgba(40,24,11,1)] p-6 md:p-8 rounded-sm">
                  <div className="flex justify-between items-center border-b border-zinc-200 pb-3 mb-6">
                    <div>
                      <span className="font-mono text-xxs font-bold text-brand-neutral-variant uppercase">
                        Form ID: ESU-WILD-092
                      </span>
                      <h2 className="font-display text-lg text-brand-neutral uppercase mt-1">
                        WILDLIFE OBSERVATION INQUIRY
                      </h2>
                    </div>
                    {/* Retro clipboard decorative graphic */}
                    <div className="w-12 h-14 border-2 border-zinc-300 rounded bg-zinc-100 flex flex-col items-center justify-between p-1 select-none shadow-inner">
                      <div className="w-6 h-2 bg-zinc-400 rounded-xs" />
                      <div className="w-8 h-1.5 bg-zinc-300 rounded-xxs" />
                      <div className="w-8 h-1.5 bg-zinc-300 rounded-xxs" />
                      <div className="w-8 h-1.5 bg-zinc-300 rounded-xxs" />
                    </div>
                  </div>

                  {contactFeedback ? (
                    <div className="py-14 text-center flex flex-col items-center justify-center gap-4 animate-in fade-in duration-300">
                      <CheckCircle2 className="w-16 h-16 text-emerald-600 animate-bounce" />
                      <h3 className="font-display text-2xl text-brand-neutral uppercase">
                        Report Submitted Successfully
                      </h3>
                      <p className="font-sans text-sm text-brand-neutral-variant max-w-md">
                        Thank you, Agent. Your inquiry has been routed to Station Alpha. Our team
                        will review telemetry and follow up shortly.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="flex flex-col gap-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label className="font-mono font-bold text-xs uppercase text-brand-neutral flex items-center gap-1">
                            <User className="w-3.5 h-3.5 text-brand-secondary" />
                            <span>Agent Name</span>
                          </label>
                          <input
                            required
                            type="text"
                            placeholder="Enter full name..."
                            value={contactName}
                            onChange={(e) => setContactName(e.target.value)}
                            className="bg-white border-2 border-brand-neutral p-3 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-brand-secondary rounded-sm"
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="font-mono font-bold text-xs uppercase text-brand-neutral flex items-center gap-1">
                            <Mail className="w-3.5 h-3.5 text-brand-secondary" />
                            <span>Secure Email</span>
                          </label>
                          <input
                            required
                            type="email"
                            placeholder="example@wildlife.org"
                            value={contactEmail}
                            onChange={(e) => setContactEmail(e.target.value)}
                            className="bg-white border-2 border-brand-neutral p-3 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-brand-secondary rounded-sm"
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="font-mono font-bold text-xs uppercase text-brand-neutral flex items-center gap-1">
                            <Layers className="w-3.5 h-3.5 text-brand-secondary" />
                            <span>E-Number</span>
                          </label>
                          <input
                            type="text"
                            placeholder="E.g., E123456"
                            value={contactENumber}
                            onChange={(e) => setContactENumber(e.target.value)}
                            className="bg-white border-2 border-brand-neutral p-3 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-brand-secondary rounded-sm"
                          />
                        </div>
                      </div>

                      {/* Expedition Interests dynamic toggle chips */}
                      <div className="flex flex-col gap-2">
                        <span className="font-mono font-bold text-xs uppercase text-brand-neutral">
                          Expedition Interests
                        </span>
                        <div className="flex flex-wrap gap-2.5">
                          {["TRACKING", "CONSERVATION", "PHOTOGRAPHY", "VOLUNTEER"].map(
                            (interest) => {
                              const selected = contactInterests.includes(interest);
                              return (
                                <button
                                  key={interest}
                                  type="button"
                                  onClick={() => toggleInterest(interest)}
                                  className={`px-4 py-2 font-mono text-xs font-bold border-2 transition-all cursor-pointer rounded-xs ${
                                    selected
                                      ? "bg-brand-primary text-white border-brand-neutral shadow-[2px_2px_0px_0px_rgba(40,24,11,1)]"
                                      : "bg-white text-brand-neutral border-brand-neutral hover:bg-zinc-100"
                                  }`}
                                >
                                  {interest}
                                </button>
                              );
                            }
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="font-mono font-bold text-xs uppercase text-brand-neutral">
                          Field Notes / Message
                        </label>
                        <textarea
                          rows={4}
                          placeholder="Document your query or observation details here..."
                          value={contactMessage}
                          onChange={(e) => setContactMessage(e.target.value)}
                          className="bg-white border-2 border-brand-neutral p-3 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-brand-secondary rounded-sm resize-none"
                        />
                      </div>

                      <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-4 border-t border-zinc-100">
                        <p className="text-[11px] text-brand-neutral-variant leading-relaxed max-w-xs text-center md:text-left">
                          By submitting this report, you agree to follow the Club Safety Manual and
                          ethics code.
                        </p>
                        <button
                          type="submit"
                          className="w-full md:w-auto bg-brand-secondary-container text-brand-neutral font-display text-sm py-4 px-8 border-2 border-on-surface rounded brutal-shadow hover:translate-y-[-1.5px] hover:shadow-[5px_5px_0px_0px_rgba(40,24,11,1)] transition-all cursor-pointer inline-flex items-center justify-center gap-2"
                        >
                          <span>SUBMIT REPORT</span>
                          <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>

              {/* Sidebar col */}
              <div className="w-full lg:w-96 flex flex-col gap-6 shrink-0 md:mt-16">
                {/* QR Code & Direct Registration Card */}
                <div className="bg-[#28180b] text-white p-6 border-2 border-brand-neutral shadow-[4px_4px_0px_0px_rgba(40,24,11,1)] rounded-sm flex flex-col items-center text-center">
                  <h3 className="font-display text-lg tracking-wider uppercase text-[#ffb702] mb-1">
                    EXPEDITION REGISTRATION
                  </h3>
                  <p className="font-mono text-[10px] text-zinc-300 font-bold uppercase mb-4">
                    Scan or Click card below to register
                  </p>

                  <a 
                    href="https://bit.ly/WildLifeESOFTKandy" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group bg-[#2a1708] border-4 border-brand-neutral/40 hover:border-[#ffb702] p-4 rounded-xl flex flex-col items-center transition-all duration-300 hover:scale-105 shadow-md w-full max-w-[210px]"
                  >
                    <span className="font-display text-lg text-white font-extrabold tracking-wider mb-2.5 leading-none select-none uppercase group-hover:text-yellow-400">
                      REGISTER NOW
                    </span>
                    <div className="bg-white p-2 rounded-lg border border-brand-neutral/30">
                      <img 
                        src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=https://bit.ly/WildLifeESOFTKandy" 
                        alt="Join WildLife ESOFT Kandy QR" 
                        className="w-36 h-36 object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </a>

                  <div className="mt-5 pt-4 border-t border-zinc-700/60 w-full flex flex-col items-center">
                    <p className="font-mono text-xxs font-bold text-zinc-400 uppercase">
                      FURTHER DETAILS CONTACT
                    </p>
                    <a 
                      href="tel:0725222337" 
                      className="font-display text-xl text-white font-black hover:text-[#ffb702] transition-colors mt-1.5 flex items-center gap-2"
                    >
                      <PhoneCall className="w-4 h-4 text-brand-secondary animate-pulse" />
                      <span>072 522 2337</span>
                    </a>
                  </div>
                </div>

                {/* Station Alpha contacts */}
                <div className="bg-brand-primary text-white p-6 border-2 border-brand-neutral shadow-[4px_4px_0px_0px_rgba(40,24,11,1)] rounded-sm">
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="w-5 h-5 text-brand-secondary-container" />
                    <h3 className="font-display text-lg tracking-wider uppercase">
                      CLUB HEADQUARTERS
                    </h3>
                  </div>

                  <div className="flex flex-col gap-4 text-xs font-sans">
                    <div>
                      <p className="font-mono font-bold text-brand-secondary-container uppercase">
                        STATION ALPHA
                      </p>
                      <p className="text-zinc-300 mt-1">142 Wilderness Peak Blvd</p>
                      <p className="text-zinc-300">East Stroudsburg, PA 18301</p>
                    </div>

                    <div>
                      <p className="font-mono font-bold text-brand-secondary-container uppercase">
                        SECURE COMMS
                      </p>
                      <p className="text-zinc-300 mt-1">hq@esuwildlife.org</p>
                      <p className="text-zinc-300">+1 (570) 555-ROAR</p>
                    </div>

                    <div className="border-t border-zinc-700/50 pt-3 mt-1">
                      <p className="font-mono font-bold text-brand-secondary-container uppercase mb-1">
                        OPERATING HOURS
                      </p>
                      <div className="flex justify-between text-[11px] text-zinc-300">
                        <span>MON - FRI:</span>
                        <span>05:00 - 18:00</span>
                      </div>
                      <div className="flex justify-between text-[11px] text-zinc-300">
                        <span>SAT:</span>
                        <span>04:00 - 12:00</span>
                      </div>
                      <div className="flex justify-between text-[11px] text-zinc-300 text-brand-secondary-container font-bold">
                        <span>SUN:</span>
                        <span>FIELD WORK ONLY</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Topographic Map visual graphic */}
                <div className="bg-white border-2 border-brand-neutral shadow-[4px_4px_0px_0px_rgba(40,24,11,1)] rounded-sm overflow-hidden h-52 relative flex items-center justify-center">
                  <svg
                    viewBox="0 0 400 200"
                    className="w-full h-full text-brand-primary opacity-20 absolute inset-0 select-none scale-105 pointer-events-none"
                  >
                    {/* Topo contour line SVGs */}
                    <path
                      d="M-50,150 C50,140 80,80 150,110 C200,120 250,5 340,60 C400,90 480,110 500,200"
                      fill="none"
                      stroke="#012d1d"
                      strokeWidth="3"
                    />
                    <path
                      d="M-50,130 C45,120 75,65 145,95 C195,105 245,-10 335,45 C395,75 475,95 495,180"
                      fill="none"
                      stroke="#012d1d"
                      strokeWidth="2"
                    />
                    <path
                      d="M-50,110 C40,100 70,50 140,80 C190,90 240,-25 330,30 C390,60 470,80 490,160"
                      fill="none"
                      stroke="#012d1d"
                      strokeWidth="1.5"
                    />
                    <circle cx="280" cy="50" r="6" fill="#7d5800" className="animate-ping" />
                    <circle cx="280" cy="50" r="4" fill="#7d5800" />
                  </svg>
                  <span className="absolute bottom-4 left-4 bg-brand-primary text-white font-mono text-[9px] font-bold px-3 py-1 border border-brand-neutral shadow-[2px_2px_0px_0px_rgba(40,24,11,1)] rounded-xs uppercase">
                    LOC: STATION ALPHA
                  </span>
                </div>

                {/* Wildlife Emergency panel */}
                <div className="bg-brand-surface-card p-5 border-2 border-brand-neutral shadow-[4px_4px_0px_0px_rgba(40,24,11,1)] rounded-sm">
                  <div className="flex items-center gap-1.5 mb-2 text-brand-secondary">
                    <PhoneCall className="w-4 h-4" />
                    <span className="font-mono font-bold text-xs uppercase text-brand-neutral">
                      WILDLIFE EMERGENCY?
                    </span>
                  </div>
                  <p className="font-sans text-xs text-brand-neutral-variant leading-relaxed mb-3">
                    Immediate threats to flora or fauna should be reported to the local ranger
                    station directly.
                  </p>
                  <a
                    href="#directory"
                    onClick={(e) => {
                      e.preventDefault();
                      alert("Connecting to District Rangers Dispatcher. Hotline: 1-800-555-WILD");
                    }}
                    className="font-mono font-bold text-xs text-brand-secondary hover:underline uppercase"
                  >
                    RANGER DIRECTORY
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Global Modals container panels */}
      <UploadModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onCommit={handleCommitLog}
      />

      <BlogReaderModal post={selectedPost} onClose={() => setSelectedPost(null)} />

      {/* Footer across all tabs */}
      <Footer setActiveTab={setActiveTab} activeTab={activeTab} />
    </div>
  );
}
