"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";

interface ShareButtonProps {
  label?: string;
  className?: string;
}

export function ShareButton({
  label = "Share MCA Notes Hub",
  className = "btn btn-primary",
}: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const url = window.location.origin;
    const shareData = {
      title: "MCA Notes Hub",
      text: "Free MCA notes, important definitions, and exam revision PDFs in Hinglish and English.",
      url,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // User cancelled or share sheet unavailable — fall back to clipboard copy.
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button type="button" onClick={handleShare} className={className}>
      {copied ? (
        <>
          <Check size={16} aria-hidden="true" />
          Link Copied!
        </>
      ) : (
        <>
          <Share2 size={16} aria-hidden="true" />
          {label}
        </>
      )}
    </button>
  );
}
