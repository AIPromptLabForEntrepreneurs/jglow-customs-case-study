# JGlow Customs
**Christina Hanson · Systems architecture and UX design**

An interactive portfolio case study of a bilingual website for a custom automotive shop.

[Explore the HTML case study](index.html) · [ChristinaHanson.net](https://christinahanson.net/portfolio/jglow-customs) · [JGlow Customs](https://www.jglowcustom.com)

![JGlow desktop gallery](media/gallery.webp)

## 01 · Customer experience

A driver can recognize a starlight roof in a photo without knowing what the installation requires. The website connects service discovery, examples and vehicle-specific planning to a quote inquiry in English or Spanish.

### Mobile repair

A fixed headline and navigation strip pushed content beyond its container. Responsive type and a mobile menu gave the quote action room.

| Before | After |
|---|---|
| ![Mobile before](media/before.webp) | ![Mobile after](media/after.webp) |

## 02 · Development timeline

| Period | Milestone |
|---|---|
| July 9–10 | Service discovery and initial language routes |
| July 13–22 | Mobile headline and navigation repair |
| July 26–28 | Shared bilingual layouts |
| November 11–17 | Filterable gallery prototype |
| November 22–23 | Public release and planning guides |
| December 1 | Mobile install-prompt adjustment |

## 03 · Product walkthroughs

| Recording | What to look for |
|---|---|
| [Find a headliner install](media/gallery.mp4) · 00:19 | Combine gallery filters and return to the same selection. [Captions](media/gallery.vtt) |
| [Switch languages mid-visit](media/quote.mp4) · 00:16 | Continue the selected service in Spanish. [Captions](media/quote.vtt) |
| [Prepare a quote request](media/guide.mp4) · 00:19 | Review the planning guide and theme preference. [Captions](media/guide.vtt) |

The [HTML study](index.html#gallery) includes video controls and seekable transcripts.

## 04 · Engineering

The service catalog supplies bilingual pages and search metadata. The browser handles gallery filters. The contact page offers a hosted inquiry and direct contact options. The [architecture explorer](index.html#engineering) explains each handoff.

The stack includes Next.js, React, TypeScript, Tailwind CSS, Node.js and Railway. The hosted inquiry uses HighLevel.

## 05 · Verification

The study records checks for service routes, gallery behavior, mobile navigation and the build. A Spanish headline exceeded its container in a narrow-screen check. The demonstrations stop before sending an inquiry. CRM receipt, follow-up and appointment outcomes remain unverified.

## 06 · Contribution

Christina shaped the service catalog, bilingual browsing experience and quote handoff, and directed AI-assisted development and review. JGlow Customs owns its brand and performs the automotive work.

## View locally

Run `python3 -m http.server 8000` in this repository and open `http://localhost:8000`. Run `node --test tests/*.test.cjs` for the presentation checks.

## Rights and scope

This repository contains portfolio presentation material. Production application code and private business logic remain separate. Third-party marks and imagery belong to their respective owners. Display permissions must be confirmed before reuse.
