// Blog posts. Each entry points to a Markdown file in this folder.
// Cover images live in src/assets/img/blog/<slug>-800.webp, -1200.webp and -og.jpg (made by build/make-cover.mjs).
export const POSTS = [
  {
    slug: "website-not-secure-warning",
    file: "website-not-secure-warning.md",
    title: "Website Says \u201cNot Secure\u201d? What It Means and How to Fix It",
    short: "Website says Not secure",
    seoTitle: "Website Says \u201cNot Secure\u201d? What It Means and How to Fix It",
    description: "Seeing \"Not secure\" next to your website address? Learn what it means, why Chrome now warns visitors before your site opens, and five fixes that remove it.",
    dek: "Chrome now warns visitors before an insecure site even opens. Here's how to tell which warning you have and how to fix it, usually for free.",
    category: "Website security",
    coverAlt: "Illustration of a browser address bar showing a Not secure warning above a secure https address",
    coverLines: ["Why does my website", "say \u201cNot secure\u201d?"],
    coverArt: "secure",
    date: "2026-12-13",
    related: [
      ["Free website checker", "/"],
      ["Website accessibility checker", "/website-accessibility-checker/"],
      ["Dental website checker", "/dental-website-checker/"],
      ["Salon website checker", "/salon-website-checker/"]
    ]
  },
  {
    slug: "website-slow-on-phones",
    file: "website-slow-on-phones.md",
    title: "Why Is My Website So Slow on Phones? 8 Causes and Fixes",
    short: "Website slow on phones",
    seoTitle: "Website Slow on Phones? 8 Causes and How to Fix Them",
    description: "Is your website slow on mobile? Learn how to measure it properly, the 8 most common causes on small business sites, and which fixes to do first.",
    dek: "Most slow small business sites are slow for the same few reasons. Here's how to measure yours properly and what to fix first.",
    category: "Speed and mobile",
    coverAlt: "Illustration of a phone screen still loading after 6.4 seconds, next to a target of under 2.5 seconds",
    coverLines: ["Why is my website", "so slow on phones?"],
    coverArt: "speed",
    date: "2026-12-13",
    related: [
      ["Free website checker", "/"],
      ["Mobile friendly test", "/mobile-friendly-test/"],
      ["Restaurant website checker", "/restaurant-website-checker/"],
      ["Auto repair website checker", "/auto-repair-website-checker/"]
    ]
  },
  {
    slug: "business-not-showing-up-on-google",
    file: "business-not-showing-up-on-google.md",
    title: "Why Isn't My Business Showing Up on Google? 9 Reasons and Fixes",
    short: "Business not showing up on Google",
    seoTitle: "Business Not Showing Up on Google? 9 Reasons and Fixes",
    description: "Can't find your business on Google or Google Maps? Here's how to tell what's missing, the 9 most common reasons, and how to fix each one.",
    dek: "Missing from Google Maps, the normal search results, or both? Here's a three-search test to find the problem, and a fix for each cause.",
    category: "Getting found on Google",
    coverAlt: "Illustration of a local search results page with an empty spot where a business should be",
    coverLines: ["Why isn't my business", "showing up on Google?"],
    date: "2026-11-07",
    related: [
      ["Free website checker", "/"],
      ["Mobile friendly test", "/mobile-friendly-test/"],
      ["Contractor website checker", "/contractor-website-checker/"],
      ["Restaurant website checker", "/restaurant-website-checker/"]
    ]
  }
];
