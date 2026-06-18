import React, { useState, useRef } from "react";
import { X, UploadCloud, File, CheckCircle2 } from "lucide-react";

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCommit: (newLog: {
    title: string;
    subtitle: string;
    category: string;
    date: string;
    notes?: string;
  }) => void;
}

export const UploadModal: React.FC<UploadModalProps> = ({
  isOpen,
  onClose,
  onCommit,
}) => {
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [category, setCategory] = useState("Mammalian Tracking");
  const [notes, setNotes] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [completed, setCompleted] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(true);
  };

  const handleDragLeave = () => {
    setDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    // Convert category type to match standard table tags
    let matchCat = "PREDATORS";
    if (category.toLowerCase().includes("ornitho")) matchCat = "AVIAN";
    else if (category.toLowerCase().includes("botanical")) matchCat = "BOTANICAL";
    else if (category.toLowerCase().includes("environ")) matchCat = "CONSERVATION";
    else if (category.toLowerCase().includes("aquatic")) matchCat = "AQUATIC";
    else if (category.toLowerCase().includes("mammal")) matchCat = "MAMMALIAN";

    // Format current date nicely
    const options: Intl.DateTimeFormatOptions = {
      month: "short",
      day: "numeric",
      year: "numeric",
    };
    const formattedDate = new Date().toLocaleDateString("en-US", options);

    onCommit({
      title,
      subtitle: subtitle || "Field Trek Record",
      category: matchCat,
      date: formattedDate,
      notes: notes,
    });

    setCompleted(true);
    setTimeout(() => {
      // reset states
      setTitle("");
      setSubtitle("");
      setCategory("Mammalian Tracking");
      setNotes("");
      setSelectedFile(null);
      setCompleted(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-xs">
      <div className="bg-brand-bg w-full max-w-2xl border-4 border-brand-neutral brutal-shadow p-6 md:p-8 flex flex-col gap-6 animate-in slide-in-from-bottom-4 duration-300">
        
        {/* Header bar */}
        <div className="flex justify-between items-start">
          <div>
            <h2 className="font-display text-2xl text-brand-primary leading-none">
              LOG NEW JOURNEY
            </h2>
            <p className="font-mono text-xs font-bold text-brand-neutral-variant uppercase mt-1">
              Field Observation Protocol #71
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="p-1.5 border-2 border-brand-neutral hover:bg-red-200 transition-colors bg-white cursor-pointer"
          >
            <X className="w-4 h-4 text-brand-neutral" />
          </button>
        </div>

        {completed ? (
          <div className="py-12 flex flex-col items-center justify-center gap-4 text-center">
            <CheckCircle2 className="w-16 h-16 text-emerald-600 animate-bounce" />
            <h3 className="font-display text-xl text-brand-primary">COMMIT SUCCESSFUL</h3>
            <p className="font-mono text-xs text-brand-neutral-variant">
              Observations and telemetry synced with wilderness protocol.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="font-mono font-bold text-xs uppercase text-brand-neutral">
                  Expedition Title
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Denali Range Raptor Survey"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="border-2 border-brand-neutral p-3 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-brand-secondary bg-white"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-mono font-bold text-xs uppercase text-brand-neutral">
                  Subtitle / Region
                </label>
                <input
                  type="text"
                  placeholder="e.g. Northeast Ridge Valley"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  className="border-2 border-brand-neutral p-3 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-brand-secondary bg-white"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-mono font-bold text-xs uppercase text-brand-neutral">
                Primary Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="border-2 border-brand-neutral p-3 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-brand-secondary bg-white cursor-pointer"
              >
                <option>Mammalian Tracking</option>
                <option>Ornithological Survey</option>
                <option>Botanical Mapping</option>
                <option>Aquatic Survey</option>
                <option>Environmental Assessment</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-mono font-bold text-xs uppercase text-brand-neutral">
                Observation Notes
              </label>
              <textarea
                placeholder="Detailed field notes including climate, behavior, and visual markers..."
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="border-2 border-brand-neutral p-3 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-brand-secondary bg-white"
              />
            </div>

            {/* Custom Interactive Drag and Drop panel */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed p-6 rounded text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-2 ${
                dragging
                  ? "border-brand-secondary bg-brand-surface-container-high"
                  : "border-brand-neutral bg-brand-surface-card hover:bg-brand-surface-container"
              }`}
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept="image/*,.gpx,.kml,.txt"
              />

              {selectedFile ? (
                <>
                  <File className="w-8 h-8 text-brand-secondary" />
                  <p className="font-mono font-bold text-xs text-brand-neutral uppercase">
                    {selectedFile.name}
                  </p>
                  <p className="text-[10px] text-brand-neutral-variant uppercase">
                    {(selectedFile.size / 1024).toFixed(1)} KB — Ready to lock
                  </p>
                </>
              ) : (
                <>
                  <UploadCloud className="w-10 h-10 text-brand-neutral-variant" />
                  <p className="font-mono font-bold text-xs uppercase text-brand-neutral">
                    DRAG & DROP MEDIA ASSETS
                  </p>
                  <p className="text-[10px] text-brand-neutral-variant uppercase">
                    High-resolution JPEG/PNG or GPX map files preferred
                  </p>
                  <span className="mt-2 bg-brand-neutral text-white font-mono text-xs px-4 py-1.5 hover:bg-brand-neutral-variant">
                    BROWSE FILES
                  </span>
                </>
              )}
            </div>

            {/* Form actions */}
            <div className="flex justify-end gap-3 pt-4 border-t border-zinc-200">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 font-mono text-xs font-bold border-2 border-brand-neutral rounded hover:bg-zinc-200 transition-all cursor-pointer bg-white"
              >
                CANCEL
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 bg-brand-secondary-container text-brand-neutral font-display text-sm border-2 border-brand-neutral rounded brutal-shadow hover:translate-y-[-1.5px] hover:shadow-[5px_5px_0px_0px_rgba(40,24,11,1)] transition-all cursor-pointer"
              >
                COMMIT TO LOGS
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
