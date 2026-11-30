import { defineConfig } from 'vitepress'

const hostname = 'https://sugargoospreadsheet-linktree.com'
const siteTitle = 'Sugargoo Spreadsheet 2026: Quick Links, Categories, Brands & All Finds'
const siteDescription = 'Use the Sugargoo Spreadsheet 2026 quick link hub for category directories, brand links, All Finds, QC notes, shipping guides, and the independent budget site.'

export default defineConfig({
  title: siteTitle,
  titleTemplate: false,
  description: siteDescription,
  lang: 'en-US',
  cleanUrls: 'with-subfolders',
  srcExclude: ['README.md'],

  head: [
    ['script', { async: '', src: 'https://www.googletagmanager.com/gtm.js?id=GTM-K5FMNTNC' }],
    ['script', {}, `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
    `],
    ['meta', { name: 'google-site-verification', content: 'EnHLB-w90YQehCBgwxYRUVhmDEotaHdd9hx4cwuVWeM' }],
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/favicon.png' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:image', content: `${hostname}/favicon.png` }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
    ['meta', { name: 'twitter:image', content: `${hostname}/favicon.png` }],
    ['script', {}, `
      (function() {
        function track() {
          if (typeof window.gtag === 'function') window.gtag('event', 'directory_link_click', { event_category: 'navigation' });
        }
        document.addEventListener('click', function(event) {
          var link = event.target.closest && event.target.closest('a[href^="http"]');
          if (link) track();
        });
      })();
    `],
  ],

  transformHead({ pageData }) {
    const path = pageData.relativePath === 'privacy-policy.md' ? '/privacy-policy/' : '/'
    const url = `${hostname}${path}`
    const pageTitle = pageData.frontmatter?.title || siteTitle
    const pageDescription = pageData.frontmatter?.description || siteDescription
    const faqSchema = pageData.relativePath === 'index.md' ? JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'mainEntity': [{"@type":"Question","name":"What is this Sugargoo Spreadsheet link hub?","acceptedAnswer":{"@type":"Answer","text":"It is an independent quick-navigation directory for categories, brands, All Finds, budget routes, QC notes, and external data views. It is not operated by Sugargoo or Linktree."}},{"@type":"Question","name":"Where are current prices, availability, and policies checked?","acceptedAnswer":{"@type":"Answer","text":"Current records, prices, availability, QC material, shipping fees, and policies are controlled by the linked third-party destination. Review those details there before making a decision."}},{"@type":"Question","name":"Does this website process orders or payments?","acceptedAnswer":{"@type":"Answer","text":"No. This site does not sell products or handle sign-in, orders, payments, warehousing, shipping, refunds, or after-sales support. Those actions belong to the linked third-party destination."}}]
    }) : null
    return [
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { property: 'og:description', content: pageDescription }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { name: 'twitter:title', content: pageTitle }],
      ['meta', { name: 'twitter:description', content: pageDescription }],
      ...(faqSchema ? [['script', { type: 'application/ld+json' }, faqSchema]] : []),
    ]
  },

  themeConfig: {
    logo: { src: '/favicon.png', alt: 'Sugargoo Spreadsheet Link Hub logo' },
    siteTitle,
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Categories', link: '/#categories-title' },
      { text: 'Brands', link: '/#brand-directory' },
      { text: 'All Products', link: 'https://productsite-8wf.pages.dev/?view=styles&platform=Sugargoo&utm_source=best_sugargoo&utm_medium=referral&utm_campaign=nav', target: '_blank', rel: 'nofollow sponsored noopener noreferrer' },
      { text: 'Budget Site', link: 'https://sugargoospreadsheet-budget.com/' },
      { text: 'Privacy Policy', link: '/privacy-policy/' },
    ],
    sidebar: false,
    outline: false,
  },

  sitemap: {
    hostname,
    transformItems(items) {
      return items.map((item) => ({ ...item, url: item.url.endsWith('/') ? item.url : `${item.url}/` }))
    },
  },
})
