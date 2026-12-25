import { useEffect } from 'react';
import { X } from 'lucide-react';

interface LightboxModalProps {
  open: boolean;
  imageSrc: string;
  alt: string;
  caption?: string;
  onClose: () => void;
}

export function LightboxModal({
  open,
  imageSrc,
  alt,
  caption,
  onClose,
}: LightboxModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={alt}
    >
      <button
        type="button"
        aria-label="Close screenshot preview"
        onClick={onClose}
        className="absolute inset-0 bg-black/85 cursor-pointer"
      />
      <div className="relative max-w-md w-full flex flex-col items-center">
        <button
          type="button"
          aria-label="Close lightbox"
          onClick={onClose}
          className="self-end mb-3 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
        <img
          src={imageSrc}
          alt={alt}
          className="max-h-[76vh] w-auto rounded-2xl border border-white/15 shadow-2xl object-contain"
          referrerPolicy="no-referrer"
        />
        {caption && (
          <p className="mt-3 text-center text-xs text-slate-300 max-w-sm">{caption}</p>
        )}
      </div>
    </div>
  );
}
