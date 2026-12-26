"use client";

import { useState } from "react";

// Shows the article image; if the link is missing or broken, shows a clean
// HealthKo placeholder instead of a broken-image icon.
export default function BlogImage({ src, alt, className = "", loading }) {
  const [failed, setFailed] = useState(!src);

  // If the image already failed before React loaded, onError never fires:
  // check it once when React attaches to the <img>.
  const checkAlreadyFailed = (img) => {
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  };

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/logo/icon.svg" alt="" className="h-14 w-auto opacity-60" />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={checkAlreadyFailed}
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
