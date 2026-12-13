A customer clicks through to your website and the first thing they notice isn't your photos or your prices. It's two words next to your address: "Not secure."

Most people don't know exactly what it means, and they don't stop to look it up. They just feel uneasy, and plenty of them hit the back button and choose someone else.

Since October 2026 the stakes are higher. Google Chrome now [asks people for permission](https://blog.google/security/chrome-now-warns-before-insecure-http-connections/) before it opens a website that doesn't use a secure connection. So instead of a small label, a first-time visitor can get a full warning page before they see anything of yours at all.

Fixing it is usually quick, and often free. Here's what the warning means, how to tell which version you're dealing with, and how to get rid of it for good.

## What "Not secure" actually means

Every website address starts with either `http://` or `https://`. The "s" stands for secure. It means the connection between your visitor's browser and your website is encrypted, so nobody in between, like someone on the same café Wi-Fi, can read or change what's being sent.

To use https, a website needs an SSL certificate (you'll also see it called a TLS certificate). Think of it as an ID card that proves the site is really yours and switches on the encryption.

If your site loads over plain http, browsers label it "Not secure." It doesn't mean you've been hacked, and it doesn't mean there's a virus. It means the connection isn't protected. But your customers can't tell the difference, and from where they're sitting it looks like a risk.

## Why it matters more than it used to

- **Browsers are stricter.** Chrome has shown "Not secure" on http pages since 2018. Now it goes further and warns people before the page even opens.
- **Forms.** If your site has a contact form, a quote request or a booking form, the details people type in travel unprotected without https. That's your customers' names, phone numbers and addresses.
- **Google.** Google has used https as a [small ranking signal](https://developers.google.com/search/blog/2014/08/https-as-ranking-signal) since 2014. On its own it won't make or break your ranking, but there's no good reason to give it away.

## First, work out which warning you have

There are three different problems that people describe as "my site says not secure." Each one has a different fix, so it's worth checking which you've got. Open your site in Chrome, ideally on a phone and a computer.

| What you see | What it usually means |
| --- | --- |
| "Not secure" next to your web address | Your site has no certificate, or it isn't sending people to the https version |
| A full warning page: "Your connection is not private" | Your certificate has expired, or it doesn't cover the exact address people typed |
| A padlock that's missing or crossed out on some pages only | The page is secure, but some images or scripts still load over http (called "mixed content") |

## Fix 1: Get a certificate

If your site has never had a certificate, start here. In most cases it won't cost you anything.

- **Website builders** like Wix, Squarespace and Shopify include a certificate automatically. If you see "Not secure" on one of these, check your domain settings. It's usually a domain that was connected in a way the builder couldn't secure.
- **Most web hosts** offer free certificates through [Let's Encrypt](https://letsencrypt.org/), a non-profit. Look in your hosting control panel for "SSL" or "Let's Encrypt" and switch it on for your domain.
- **Paid certificates** exist too, but for a local business website, a free one gives exactly the same padlock and the same encryption.

## Fix 2: Send everyone to the https version

Installing a certificate isn't the end of it. Your site can now load over https, but it can often still load over plain http too, and old links, bookmarks and some Google results will keep sending people there.

You need a redirect that automatically moves every visitor from `http://` to `https://`. Many hosts have a simple "Force HTTPS" switch. On WordPress, also go to **Settings → General** and make sure both addresses there start with `https://`.

To test it, type your address with `http://` in front. It should jump to the https version straight away.

## Fix 3: Clean up mixed content

This is the one people miss after they think they've fixed everything. The page itself loads securely, but a few things on it still point to `http://` addresses. Usually it's images that were added years ago, a logo hard-coded into the theme, or an old embedded widget.

Modern browsers try to load these over https anyway, and they [block risky ones](https://web.dev/articles/fixing-mixed-content) like scripts. That can leave you with broken images, a form that doesn't work, or a padlock that won't show.

To find them, open the page in Chrome on a computer, press F12, and look at the Console tab for messages that mention "Mixed Content." Each one names the file that's causing it. On WordPress, a search-and-replace plugin can update old `http://yourdomain.com` links to `https://` across the whole site in one go. Take a backup first.

## Fix 4: Make sure it renews by itself

Certificates don't last forever. Free Let's Encrypt certificates are [valid for 90 days](https://letsencrypt.org/docs/cert-lifetimes/) and are meant to renew automatically. Across the industry, certificate lifetimes are getting shorter, so renewal really needs to be automatic.

If your site suddenly shows "Your connection is not private" after working fine for months, an expired certificate is the most likely reason. Check that auto-renew is turned on in your hosting panel. If you pay for a certificate, find out when it expires and set a reminder a few weeks before.

## Fix 5: Cover www and non-www

People type your address in different ways: `yourbusiness.com` and `www.yourbusiness.com`. Your certificate needs to cover both, or one of them will show a full warning page. Most hosts handle this when you tick both versions while setting up the certificate. Then pick one as your main address and redirect the other to it.

[[scan]]

## Quick answers to common questions

### Does "Not secure" mean my website has been hacked?

No. It's about the connection, not about what's on your site. A hacked website can have a perfectly good padlock, and a clean website can show "Not secure." If you're also seeing strange pages, pop-ups or redirects you didn't set up, that's a separate problem, and you should get it looked at.

### Do I have to pay for an SSL certificate?

Usually not. Free certificates from Let's Encrypt give the same encryption and the same padlock as paid ones. Paid certificates mainly add things like a warranty or extra company checks, which most local businesses don't need.

### Will switching to https slow my site down?

No, not in any way a visitor would notice. In fact, the faster modern connection types that browsers use need https to work, so a secure site can end up quicker.

### I switched to https. Do I need to tell Google?

Google will find the change through your redirects, but you can help. Make sure your sitemap lists the https addresses, and check the Pages report in Google Search Console over the following weeks.

## Your checklist

- Open your site in Chrome and note which warning you see, if any.
- Turn on a free certificate in your hosting panel or website builder.
- Redirect every http address to https.
- Check the browser console for "Mixed Content" and fix those links.
- Make sure the certificate renews automatically.
- Check that both the www and non-www versions work.

Our free website checker tests your homepage's secure connection along with speed, mobile and the things that win you calls, and tells you what to fix first. If your site is secure but still slow, read [why your website is slow on phones](/blog/website-slow-on-phones/) next.
