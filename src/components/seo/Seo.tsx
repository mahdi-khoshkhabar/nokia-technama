const SITE = 'https://nokia.technama.example'; // با دامنه واقعی جایگزین شود
const SITE_NAME = 'تک‌نما';
const DEFAULT_OG = `${SITE}/og/technama-banner.png`; // بنر کانال

export function Seo({
  title, description, path, image, type = 'article', jsonLd,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
  jsonLd?: Record<string, unknown>;
}) {
  const full = `${title} | نوکیا: از کاغذ تا شبکه`;
  const url = `${SITE}${path}`;
  const img = image ?? DEFAULT_OG;

  return (
    <>
      <title>{full}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={full} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />
      <meta property="og:locale" content="fa_IR" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={full} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />

      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </>
  );
}
