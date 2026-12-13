You open your own website on your phone and wait. The logo appears, then a blank space, then a big photo slowly fills in from the top. If it feels slow to you, it feels slower to a stranger who found you on Google and has three other options one tap away.

Google's research found that the chance of a visitor leaving [goes up 32%](https://www.thinkwithgoogle.com/data/page-load-time-statistics/) as load time goes from one second to three. On a phone with an average signal, three seconds passes quickly.

Most slow small business sites are slow for the same few reasons, and you don't need to be technical to spot yours. Here's how to measure your site properly, what usually causes the problem, and what to fix first.

## Measure it the right way first

Don't judge your site by how it loads on the office Wi-Fi, or on a phone that has opened it a hundred times. Your browser has already saved most of it, so it will look faster than it really is.

Use Google's free [PageSpeed Insights](https://pagespeed.web.dev/) instead. Paste in your homepage address and look at the **Mobile** tab, not Desktop. The mobile test acts like a mid-range phone on a slower mobile connection, which is much closer to what your customers have.

You'll see two kinds of results:

- **A score out of 100.** This comes from a test run in Google's lab. It's good for spotting problems, but you don't need to chase a perfect 100.
- **Real-user data.** If enough people visit your site, Google also shows how fast it loaded for actual visitors over the last 28 days.

The number to watch is called Largest Contentful Paint. It measures how long the biggest thing on the screen, usually your main photo or headline, takes to appear. [Google's target](https://web.dev/articles/vitals) is 2.5 seconds or less. If your mobile result is well over that, one or more of the problems below is probably the cause.

## 1. Your photos are far too big

This is the most common cause by a long way. A photo straight from a modern phone or camera can be 4,000 pixels wide and several megabytes in size. On a phone screen it shows up around 400 pixels wide. Your visitor downloads ten times more than they can see.

Resize photos before you upload them. About 1,600 pixels wide is plenty for a full-width banner, and most other images can be much smaller. Then run them through a free compressor like [Squoosh](https://squoosh.app/) or TinyPNG. If your website accepts the WebP format, use it. Google says WebP photos are [25 to 34% smaller](https://developers.google.com/speed/webp) than JPEGs of the same quality.

## 2. Everything loads at once

If your homepage has a gallery, a team section and a dozen project photos, the phone may try to fetch all of them before the visitor has scrolled an inch.

Images further down the page can wait until they're needed. This is called lazy loading, and WordPress and most website builders now do it for you. If yours doesn't, your developer can add `loading="lazy"` to the images below the first screen.

Just don't do it to the big image at the top. Google [advises against](https://web.dev/articles/browser-level-image-lazy-loading) lazy-loading the first image people see, because it delays exactly the thing they're waiting for.

## 3. A slider or a video at the top

A slider that rotates through five large photos, or a video playing in the background, looks great on a designer's big monitor. On a phone it means five big downloads, or a whole video file, before anything useful shows up. Most people never get past the first slide anyway.

Swap it for one strong photo, a clear headline and a call or booking button. It loads faster, and it gives people the information they came for straight away.

## 4. Too many plugins or a heavy page builder

On WordPress, each plugin can add its own code to every page, even pages where it does nothing. Twenty or thirty plugins on top of a drag-and-drop page builder adds up fast.

Go through your plugin list and delete anything you no longer use. Where two plugins do a similar job, keep the better one.

## 5. Add-ons from other companies

Chat bubbles, pop-ups, review widgets, Instagram feeds, booking widgets and tracking codes all load from someone else's server. Each one seems small. Together they can take longer to load than the rest of your site.

Keep the ones that actually bring in customers and remove the rest. It's common to find two or three tracking codes left behind by different marketers over the years, when one would do.

## 6. Slow hosting or no caching

If the screen stays blank for a while before anything appears, the problem may be your server rather than the page itself. Very cheap shared hosting can slow down when lots of other websites share the same machine.

Caching makes a big difference. Instead of building the page from scratch for every visitor, the server hands over a ready-made copy. Most good hosting plans include it, and on WordPress a caching plugin can do the same job. A free service like Cloudflare can also deliver your pages from a server closer to the visitor.

## 7. Too many fonts

Every font style is a separate download. A site that uses three fonts, each in regular, bold and italic, asks the phone to fetch nine font files before the text looks right.

For almost any business website, one or two fonts in two or three weights is plenty.

## 8. The page jumps around while it loads

This isn't strictly about speed, but it feels like it. You go to tap "Call now", a banner loads above it, and you hit something else instead. Google measures this as well.

It usually happens when images don't have their size set, or when a cookie notice or promo bar pushes everything down. A developer can fix it by giving images fixed sizes and reserving space for anything that loads late.

[[scan]]

## Why is my site fast on my computer but slow on my phone?

Phones have slower processors than laptops, and mobile data has more delay than home broadband. The same page takes longer to download on a phone and longer to put together once it arrives. That's why your mobile score in PageSpeed Insights is usually much lower than the desktop one. It's also why the mobile result is the one that matters, since most local searches happen on phones.

## Does a slow site hurt my Google ranking?

It can, but less than many people think. Google says it [uses Core Web Vitals](https://developers.google.com/search/docs/appearance/page-experience) in its ranking systems, but it also says relevance comes first, and that great scores alone won't put a page at the top.

Where speed really costs you is with people. A visitor who leaves before your page loads never sees your prices, your reviews or your phone number.

## What to fix first

If you only have time for three things, do these:

1. Resize and compress the photos on your homepage.
2. Replace any slider or background video with a single image.
3. Remove plugins and add-ons you don't use.

On most small business websites, those three alone make a clear difference. Run PageSpeed Insights again afterwards so you can see what changed.

If you'd like a quick read on your own site, our free checker runs Google's speed test on your homepage along with checks for calls, bookings and Google, then lists what to fix first. If you're on mobile right now, the [mobile friendly test](/mobile-friendly-test/) is a good place to start. And if people can't find you on Google at all, start with [why your business isn't showing up on Google](/blog/business-not-showing-up-on-google/).
