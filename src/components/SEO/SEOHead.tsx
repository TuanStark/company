import React, { useEffect } from 'react';

export interface SEOHeadProps {
  title?: string;
  description?: string;
  ogImage?: string;
  canonicalUrl?: string;
}

export const DEFAULT_SEO = {
  title: 'S.T.A.R.K — Digital Studio & Creative Engineering | Thiết Kế Website & UI/UX Đẳng Cấp',
  description:
    'S.T.A.R.K là digital studio hàng đầu chuyên thiết kế UI/UX độc bản, phát triển website hiệu năng cao, trải nghiệm 3D tương tác và hệ thống số cho các thương hiệu dẫn đầu.',
  ogImage: 'https://starkstudio.vn/og-image.jpg',
  canonicalUrl: 'https://starkstudio.vn/',
};

export const SEOHead: React.FC<SEOHeadProps> = ({
  title = DEFAULT_SEO.title,
  description = DEFAULT_SEO.description,
  ogImage = DEFAULT_SEO.ogImage,
  canonicalUrl = DEFAULT_SEO.canonicalUrl,
}) => {
  useEffect(() => {
    // 1. Dynamic document title
    if (title && document.title !== title) {
      document.title = title;
    }

    // 2. Helper to set or update meta tag
    const setMetaTag = (attrName: string, attrValue: string, content: string) => {
      let element = document.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attrName, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 3. Helper for canonical link
    const setCanonical = (url: string) => {
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', url);
    };

    if (description) {
      setMetaTag('name', 'description', description);
      setMetaTag('property', 'og:description', description);
      setMetaTag('name', 'twitter:description', description);
    }

    if (title) {
      setMetaTag('property', 'og:title', title);
      setMetaTag('name', 'twitter:title', title);
    }

    if (ogImage) {
      setMetaTag('property', 'og:image', ogImage);
      setMetaTag('name', 'twitter:image', ogImage);
    }

    if (canonicalUrl) {
      setCanonical(canonicalUrl);
      setMetaTag('property', 'og:url', canonicalUrl);
    }
  }, [title, description, ogImage, canonicalUrl]);

  return null;
};
