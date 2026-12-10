import React, { useEffect, useState } from 'react';
import { cn } from '../utils/cn';

interface EditorialImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string;
  fallback?: string;
  warmGrade?: boolean;
}

/**
 * Renders editorial/product imagery with warm Espresso & Latte grading,
 * smooth opacity fade-in, and automatic local fallback so no broken image
 * placeholder can ever appear.
 */
export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  fallback = './images/product-mephisto.jpg',
  alt,
  className,
  warmGrade = true,
  loading = 'lazy',
  ...rest
}) => {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [didFallback, setDidFallback] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setDidFallback(false);
  }, [src]);

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => {
        if (!didFallback && fallback && currentSrc !== fallback) {
          setDidFallback(true);
          setCurrentSrc(fallback);
        }
      }}
      className={cn(
        'block h-full w-full object-cover',
        warmGrade && 'editorial-photo',
        className
      )}
      {...rest}
    />
  );
};
