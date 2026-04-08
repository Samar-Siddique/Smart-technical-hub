import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
  width?: number;
  height?: number;
  objectFit?: "cover" | "contain" | "fill" | "none" | "scale-down";
  priority?: boolean;
  sizes?: string;
}

const OptimizedImage = ({
  src,
  alt,
  className,
  loading = "lazy",
  width,
  height,
  objectFit = "cover",
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
}: OptimizedImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (priority && imgRef.current?.complete) {
      setIsLoaded(true);
    }
  }, [priority]);

  const handleLoad = () => {
    setIsLoaded(true);
  };

  const handleError = () => {
    setError(true);
    setIsLoaded(true);
  };

  // Generate responsive srcset for different screen sizes
  const getSrcSet = (baseSrc: string) => {
    // If it's an external URL, return as is
    if (baseSrc.startsWith("http")) {
      return undefined;
    }

    // For local images, we can add query params for optimization
    // In production, these would be handled by a CDN or image service
    const sizes = [400, 800, 1200, 1600];
    return sizes
      .map((size) => `${baseSrc}?w=${size} ${size}w`)
      .join(", ");
  };

  if (error) {
    return (
      <div
        className={cn(
          "flex items-center justify-center bg-muted text-muted-foreground",
          className
        )}
        style={{ width, height }}
      >
        <span className="text-sm">Image not available</span>
      </div>
    );
  }

  return (
    <div className={cn("relative w-full h-full", className?.includes("absolute") ? "" : className)}>
      {/* Placeholder/Skeleton */}
      {!isLoaded && (
        <div
          className="absolute inset-0 bg-muted animate-pulse z-0"
        />
      )}

      {/* Actual Image */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={priority ? "eager" : loading}
        decoding="async"
        className={cn(
          "transition-opacity duration-300 relative z-10",
          isLoaded ? "opacity-100" : "opacity-0",
          objectFit === "cover" && "object-cover w-full h-full",
          objectFit === "contain" && "object-contain w-full h-full",
          objectFit === "fill" && "object-fill w-full h-full",
          objectFit === "none" && "object-none w-full h-full",
          objectFit === "scale-down" && "object-scale-down w-full h-full",
          className?.includes("absolute") && className,
          !width && !height && !className?.includes("absolute") && "w-full h-auto"
        )}
        style={
          width && height
            ? {
                width: "100%",
                height: "100%",
                minHeight: "100%",
              }
            : className?.includes("absolute")
            ? {
                width: "100%",
                height: "100%",
              }
            : undefined
        }
        onLoad={handleLoad}
        onError={handleError}
        srcSet={getSrcSet(src)}
        sizes={sizes}
      />
    </div>
  );
};

export default OptimizedImage;

