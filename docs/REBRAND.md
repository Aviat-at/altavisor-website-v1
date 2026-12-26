# TernOak website rebrand

Completed 31 October 2026. This change applies the supplied TernOak identity to the existing website. It preserves its pages, ERP positioning, Morgan assistant, and existing work in progress. The attached sprint plans were used as brand references; their broader rebuild and release tasks were not adopted.

## Brand assets

The company name is **TernOak**, with capital T and O and no legal suffix. Colours come from the supplied logo preview:

| Role | Colour |
| --- | --- |
| Wine | `#28171D` |
| Espresso | `#231B18` |
| Copper | `#B84F2D` |
| Gold | `#F0B66E` |
| Cream | `#FBF5EB` |

`public/brand/ternoak-primary.svg` preserves the supplied vector master. Cropped light and dark lockups, the standalone oak emblem, favicon, Apple touch icon, and social preview are in `public/brand/`. The shared `BrandLogo` component uses the light or dark variant to suit its background. Shared theme variables use the `--to-` prefix; the local theme preference uses `ternoak-theme`.

The platform illustration at `public/illustrations/product_platform.webp` was edited with the built-in ImageGen tool to replace embedded branding. The other eleven illustrations were visually checked for the old company name. Its generated transparent PNG remains in the image tool's output directory; the website uses an optimised 1024px WebP with transparency.

## Domain and email

The user confirmed `https://ternoak.com` and `hello@ternoak.com`. `.env.example` documents `NEXT_PUBLIC_SITE_URL`, `CONTACT_EMAIL_TO`, and `CONTACT_EMAIL_FROM`. Site metadata, canonical URLs, sitemap, robots, contact copy, email templates, and Morgan's prompts use the TernOak identity.

`CONTACT_EMAIL_FROM` defaults to `Morgan at TernOak <morgan@ternoak.com>`. Verify this sender with Resend or configure another verified sender. Existing API secrets were preserved. No external email was sent, domain/DNS records changed, or production deployment performed.

## Verification

- `npm run test:run`: all 96 existing tests passed across three files, using mocked email delivery.
- `npx tsc --noEmit`: passed.
- `npm run build`: passed, including TypeScript and generation of all routes.
- Local production HTTP checks: all fourteen public pages returned 200, used TernOak titles and the expected canonical origin, and contained no old company name. Nine metadata/brand/image endpoints returned 200. An unknown route returned 404.
- Source, metadata, and package manifests were scanned for old branding; all referenced illustration and logo paths exist.
- SVG/PNG brand artwork and the edited platform illustration were visually inspected. Interactive desktop/mobile browser checks were unavailable because the Browser execution tool was not exposed in this session.

The first sandboxed build could not fetch the existing Google Fonts; the normal build passed with network access. No font or dependency changes were needed.

## Illustration edit prompt

Built-in ImageGen edit; input 1 was the existing platform illustration and input 2 was the supplied TernOak logo preview. Transparent background was requested. The exact prompt was:

> Use case: text-localization. Asset type: existing website ERP platform illustration. Input image 1 is the edit target; image 2 is only the TernOak brand guide. Rebrand image 1 with the smallest possible edits: replace "Altavisor ERP" in the central dashboard header with exactly "TernOak ERP"; replace "Altavisor CORE" in the central orange block with exactly "TernOak CORE". Replace the old triangular A logo beside the dashboard header with the copper oak emblem from the TernOak guide. Preserve the target illustration composition, all figures, their faces and poses, all module cards, arrows, charts and other wording. Preserve the genuinely transparent background and square canvas. Do not add a background or a frame. New brand text must be clean and correctly spelled T-e-r-n-O-a-k. Remove every occurrence of Altavisor. Output one edited illustration only, without the brand guide.
