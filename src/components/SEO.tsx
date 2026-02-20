
import React from 'react';
import { Helmet } from 'react-helmet-async';

/**
 * Interface for the SEO component props
 */
interface SEOProps {
  /** Page title */
  title?: string;
  /** Meta description */
  description?: string;
  /** Canonical URL */
  canonical?: string;
  /** Open Graph type (website, article, etc.) */
  ogType?: string;
  /** Open Graph image URL */
  ogImage?: string;
  /** Twitter card type */
  twitterCard?: string;
  /** Language (pt-br, en, fr, es) */
  lang?: string;
}

/**
 * Dynamic SEO component to manage meta tags for each page
 */
const SEO: React.FC<SEOProps> = ({
  title = "FUTEBoleiro 2.0 - O Portal do Torcedor",
  description = "Acompanhe jogos ao vivo, notícias, vídeos e tabelas dos principais campeonatos de futebol do mundo. O portal definitivo para o torcedor apaixonado.",
  canonical = "https://futeboleiro.com.br",
  ogType = "website",
  ogImage = "/logo.png", // Using existing logo as fallback
  twitterCard = "summary_large_image",
  lang = "pt-br"
}) => {
  const siteName = "FUTEBoleiro 2.0";
  const fullTitle = title.includes(siteName) ? title : `${title} | ${siteName}`;

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <html lang={lang} />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:image" content={ogImage} />

      {/* Twitter */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Additional SEO Tags */}
      <meta name="robots" content="index, follow" />
      <meta name="googlebot" content="index, follow" />
      <meta name="theme-color" content="#0f172a" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
    </Helmet>
  );
};

export default SEO;
