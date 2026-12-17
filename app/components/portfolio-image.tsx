"use client";

import Image from "next/image";
import { useState } from "react";

type PortfolioImageProps = {
  name: string;
  alt: string;
  variant?: "gallery" | "profile";
};

export default function PortfolioImage({
  name,
  alt,
  variant = "gallery",
}: PortfolioImageProps) {
  const [failed, setFailed] = useState(false);
  const isProfile = variant === "profile";

  return (
    <div className={isProfile ? "profile-image-frame" : `project-art${failed ? " project-art-empty" : ""}`}>
      {failed ? (
        isProfile ? (
          <div className="profile-placeholder" aria-hidden="true">BR</div>
        ) : (
          <div className="image-placeholder">
            <span className="placeholder-spark" aria-hidden="true">✳</span>
            <span className="placeholder-name">{name}</span>
            <span className="placeholder-hint">DROP YOUR PHOTO HERE</span>
          </div>
        )
      ) : (
        <Image
          alt={alt}
          className={isProfile ? "profile-image" : "project-image"}
          fill
          onError={() => setFailed(true)}
          priority={isProfile}
          sizes={isProfile ? "(max-width: 620px) 65vw, 300px" : "(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw"}
          src={`/images/${name}.jpg`}
        />
      )}
      {!isProfile && !failed && <span className="image-index">{name}</span>}
    </div>
  );
}
