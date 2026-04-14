"use client";

import { getUserImageSources } from "@/lib/user-image-url";
import { FC } from "react";

interface UserImageProps {
  src: string | undefined | null;
  alt: string;
  width: number;
  height: number;
  className?: string;
}

/**
 * Optimized image component for user-uploaded images
 * Serves AVIF with WebP and original fallbacks using <picture> element
 */
const UserImage: FC<UserImageProps> = ({
  src,
  alt,
  width,
  height,
  className,
}) => {
  const sources = getUserImageSources(src);

  if (!src) {
    return null;
  }

  return (
    <picture>
      <source srcSet={sources.avif} type="image/avif" />
      <source srcSet={sources.webp} type="image/webp" />
      <img
        src={sources.original}
        alt={alt}
        width={width}
        height={height}
        className={className}
        loading="lazy"
      />
    </picture>
  );
};

export default UserImage;
