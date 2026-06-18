import React from "react";
import { X, Calendar, User, Tag } from "lucide-react";
import { BlogPost } from "../types";

interface BlogReaderModalProps {
  post: BlogPost | null;
  onClose: () => void;
}

export const BlogReaderModal: React.FC<BlogReaderModalProps> = ({
  post,
  onClose,
}) => {
  if (!post) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-xs">
      <div className="bg-brand-bg w-full max-w-2xl border-4 border-brand-neutral brutal-shadow p-6 md:p-8 flex flex-col gap-6 animate-in slide-in-from-bottom-4 duration-300 max-h-[90vh] overflow-y-auto no-scrollbar">
        
        {/* Header toolbar */}
        <div className="flex justify-between items-start">
          <div className="flex gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="bg-brand-primary-container text-white px-2 py-0.5 rounded-xs text-[10px] uppercase font-mono font-bold tracking-wider"
              >
                {tag}
              </span>
            ))}
          </div>
          <button
            onClick={onClose}
            aria-label="Close reader"
            className="p-1.5 border-2 border-brand-neutral hover:bg-zinc-200 transition-colors bg-white cursor-pointer"
          >
            <X className="w-4 h-4 text-brand-neutral" />
          </button>
        </div>

        {/* Feature image */}
        <div className="relative border-4 border-brand-neutral rounded overflow-hidden h-64 md:h-80 shadow-[4px_4px_0px_0px_rgba(40,24,11,1)]">
          <img
            src={post.image}
            alt={post.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4 bg-brand-primary text-white font-mono text-xs font-bold px-3 py-1 border-2 border-brand-neutral shadow-[2px_2px_0px_0px_rgba(40,24,11,1)]">
            {post.category}
          </div>
        </div>

        {/* Title & Metadata */}
        <div>
          <h2 className="font-display text-2xl md:text-3xl text-brand-neutral uppercase tracking-normal mb-3">
            {post.title}
          </h2>

          <div className="flex flex-wrap gap-x-4 gap-y-2 items-center text-xs text-brand-neutral-variant font-mono">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-brand-secondary" />
              <span>{post.date}</span>
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-neutral-variant hide-mobile"></span>
            <span className="flex items-center gap-1.5">
              <User className="w-4 h-4 text-brand-secondary" />
              <span>{post.author}</span>
            </span>
          </div>
        </div>

        {/* Story details */}
        <div className="border-l-4 border-brand-secondary pl-4 py-1 italic font-sans text-brand-neutral leading-relaxed">
          {post.excerpt}
        </div>

        <p className="font-sans text-sm text-brand-neutral leading-relaxed whitespace-pre-line bg-white p-4 border-2 border-brand-neutral rounded">
          {post.content}
        </p>

        {/* Footer info/acknowledgement */}
        <div className="flex justify-end pt-4 border-t border-zinc-200">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-brand-neutral text-white font-mono text-xs font-bold border-2 border-brand-neutral hover:bg-brand-neutral-variant transition-all cursor-pointer"
          >
            DISMISS DISPATCH
          </button>
        </div>

      </div>
    </div>
  );
};
