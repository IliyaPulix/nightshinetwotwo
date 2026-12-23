# Rippa Car Detailing website

Static site: `index.html`, `styles.css`, `script.js`, `media/`, `assets/`.
Animation uses GSAP + ScrollTrigger and Lenis smooth scroll, loaded from the jsDelivr CDN.

## Put it online
Edit the files here, but upload only the contents of `dist/`: the same page, compressed.
```
npm install      (once)
npm run build    (after every change)
```
- **Web address**: fill in `SITE_URL` at the top of `build.mjs` before launch, then build. It adds the main-address tag for Google, the site map (`sitemap.xml`) and the full link to the share picture (`assets/share.jpg`).
- `dist/_headers` (Netlify, Cloudflare) and `dist/.htaccess` (Apache, cPanel) set compression and caching. Each host ignores the other's file.
- **Google's business data** is the `application/ld+json` block in index.html. Phone, address, hours and rating are left out until the real ones are known. Never add the sample rating there: Google penalises made-up reviews.
- **Speed**: page set-up is queued with `later()` in script.js and runs in small steps behind the loader. Put new set-up that measures or animates sections inside `later(() => ...)` too.

## Run locally
```
python -m http.server 5173
```
Then open http://localhost:5173

## Media
- Hero video: `media/hero.av1.mp4` (small, newer browsers) and `media/hero.mp4` (the rest), both without sound, made from `media/04e4...720w.mp4` (kept as the original). `media/hero-poster.webp` is its first frame.
- The fonts are still served by Google; their `@font-face` rules are at the top of styles.css.

## Placeholders to replace
- **Business details** (index.html, contact section + footer): phone `(03) 9000 0000`, email `hello@rippadetailing.com.au`, ABN, Instagram handle, opening hours.
- **Mobile business**: the van goes to the customer, so there is no address on the site. The covered area says Greater Melbourne only; confirm it with the customer. The map in the contact section is a drawn SVG (`.amap`, real coastline coordinates), not Google Maps. The booking form asks where the car is (`address`, required).
- **Prices**: none yet, everything says "Price on request". Bay prices are the last `<span>` in each `bay__kicker` (e.g. `From $189`). The two-step paint correction charge is the `bay__note` line in bay 04.
- **Bay details that came from us, not the customer**: the small boxes under each bay (times, `pH Neutral`, `9H`, `Up to 7 yrs`, `OEM matte`) and the whole Headlight Restoration text. Check them before launch.
- **Package prices** (Packages section, index.html): to show prices again, replace `<span class="pkg__price pkg__price--quote"><b>On request</b></span>` with `<span class="pkg__price"><small>From</small><b data-price="150,180,210">$150</b></span>` (sedan, SUV, large), and in the booking form replace `price on request` with `<span data-pill-price="exterior">from $150</span>` (`exterior`, `interior` or `full`). The vehicle switcher then updates both.
- **Package vehicle photos**: sedan and large use Unsplash studio shots, and SUV uses `media/hero-car-800.webp` and `-200.webp`, made from `media/hero-car.png` (kept as the original). For the cleanest look, use transparent PNG cut-outs and add the `pk__car--cut` class to the `<img>`. Vehicle names and descriptions are in `INFO` inside `initPackages()` in script.js.
- **Reviews**: sample text, swap for real Google reviews (the 4.9 rating badge in the reviews section is a placeholder too).
- **Service bays animation**: the bay panels show a scroll-driven top-down road, car and STOP signs, drawn in code by `initRoad()` in script.js (no image files). Which moment plays at a bay is set by `data-fx` on its `<article>` in index.html (`shine`, `messages`, `crowd`, `polish`, `sparkle`, `night`, `tint`), so bays can be reordered freely. Road width, car speed smoothing (`0.1`) and the lane side are set there. On phones (760px and below) the big animation is replaced by bay cards beside a slim road: a small car drives down it as you scroll and each bay's mini wash lights up (`initMobileBays()` in script.js). Tablets get one road section per panel.
- **Photos**: the gallery hotlinks Unsplash images (free licence). Replace the `src` with your own shots (e.g. `media/bay-01.jpg`).
- **Logo**: the slanted R with a speed cut is an inline SVG (`#rp-mark`, plus the one-colour `#rp-glyph`, in index.html) and `assets/favicon.svg`. Swap it if you have an official logo.
- **Built by Weblox**: the last line of the footer (`.footer__credit` in index.html), linked to https://weblox.site. The logo is the exact shape from that site.
- **Loader**: paint drip. A red drop falls into the dark and splashes; the liquid (SVG shapes merged by a blur-and-threshold filter, lit with specular lighting) rises into the R mark, crossfades to the crisp logo, and the name slides out beside it. Plays on every load, waits for the hero video (at most about 3 s), skipped with reduced motion. It starts only once fonts and page set-up are done; heavy set-up goes through `whenCalm()` in script.js and runs while the finished logo stands still.
- **Booking form**: six steps (car, package, extra bays, add-on services, date & time, details), run by `initForm()` in script.js. Choosing a car, package or time only selects it, and Continue moves on; finished steps can be reopened from the list. Bays 1 to 3 are the packages; bays 4 to 7 are the extras. "No package" lets a customer book only those, and then at least one is required. Add-on services are the `name="addon"` checkboxes in index.html; they have no prices yet, so the form says the price is confirmed with the booking. The last step plays the wash finale (`washScene()`) with the customer's own car. It validates in the browser but **doesn't send anywhere yet**: connect it to Formspree, Netlify Forms or your booking system (see the `TODO` in script.js).
- **Secret 10% off**: a detailer character peeks in the first time a visitor clicks into Name, Phone or Email. Collecting his envelope takes 10% off every price shown (none at the moment) and adds `discount = 10% off (secret envelope)` to the request. The choice is saved in the browser (`localStorage` key `rippa-secret-10`). To see him again while testing, clear that key or the site data. The logic is `initDeal()` in script.js; the bubble text and envelope wording are in index.html.
- **Booking days and times**: edit `HOURS` (opening hours per weekday), `WINDOWS` (morning, midday, afternoon) and `MONTHS_AHEAD` above `initForm()` in script.js. Closed days and windows outside opening hours can't be picked. Keep them the same as the hours in the Contact section.
- **Colours**: the theme is #FE2E4B on neutral black. The shades are the `--red-*`, `--gloss` and `--gloss-btn` variables at the top of styles.css; the car scene's own colours are in `initRoad()` in script.js.
