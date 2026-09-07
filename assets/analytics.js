(() => {
  // Local previews must not contribute to production statistics.
  if (!['http:', 'https:'].includes(window.location.protocol)
      || ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname)
      || window.msfAnalyticsInitialized) return;
  window.msfAnalyticsInitialized = true;

  const measurementId = 'G-LD4C529XFX';
  const pageUrl = new URL(window.location.href);
  // Preserve GitHub project prefixes and campaign parameters; merge index aliases.
  pageUrl.pathname = pageUrl.pathname.replace(/\/index\.html$/, '/');
  pageUrl.hash = '';

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  // The config command sends one automatic page_view; do not also send it manually.
  window.gtag('config', measurementId, {
    page_location: pageUrl.href,
    page_title: document.title,
  });

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.append(tag);
})();
