# Rippa Car Detailing website

Static site: `index.html`, `styles.css`, `script.js`, `media/`, `assets/`.
Animation uses GSAP + ScrollTrigger and Lenis smooth scroll, loaded from the jsDelivr CDN.

## Run locally
```
python -m http.server 5173
```
Then open http://localhost:5173

## Placeholders to replace
- **Business details** (index.html, contact section + footer): address `Unit 4, 120 Swan Street, Richmond VIC 3121`, phone `(03) 9000 0000`, email `hello@rippadetailing.com.au`, ABN, Instagram handle, opening hours.
- **Prices** in each bay (`From $…`) and in the booking options.
- **Package prices** (Packages section, index.html): each price has `data-price="sedan,suv,large"`, e.g. `data-price="150,180,210"`. Edit those three numbers and the vehicle switcher and booking form both update.
- **Package vehicle photos**: sedan and large use Unsplash studio shots, and SUV uses `media/hero-car.png`. For the cleanest look, use transparent PNG cut-outs and add the `pk__car--cut` class to the `<img>`. Vehicle names and descriptions are in `INFO` inside `initPackages()` in script.js.
- **Reviews**: sample text, swap for real Google reviews (the 4.9 rating badge in the reviews section is a placeholder too).
- **Service bays animation**: the bay panels show a scroll-driven top-down road, car and STOP signs, drawn in code by `initRoad()` in script.js (no image files). Which moment plays at a bay is set by `data-fx` on its `<article>` in index.html (`shine`, `sparkle`, `messages`, `night`, `crowd`), so bays can be reordered freely. Road width, car speed smoothing (`0.1`) and the lane side are set there. On phones (760px and below) the big animation is replaced by bay cards beside a slim road: a small car drives down it as you scroll and each bay's mini wash lights up (`initMobileBays()` in script.js). Tablets get one road section per panel.
- **Photos**: the gallery hotlinks Unsplash images (free licence). Replace the `src` with your own shots (e.g. `media/bay-01.jpg`).
- **Logo**: the slanted R with a speed cut is an inline SVG (`#rp-mark`, plus the one-colour `#rp-glyph`, in index.html) and `assets/favicon.svg`. Swap it if you have an official logo.
- **Loader**: paint drip. A red drop falls into the dark and splashes; the liquid (SVG shapes merged by a blur-and-threshold filter, lit with specular lighting) rises into the R mark, crossfades to the crisp logo, and the name slides out beside it. Plays on every load, waits for the hero video (at most about 3 s), skipped with reduced motion. It starts only once fonts and page set-up are done; heavy set-up goes through `whenCalm()` in script.js and runs while the finished logo stands still.
- **Booking form**: six steps (car, package, extra bays, add-on services, date & time, details), run by `initForm()` in script.js. Tapping a car, package or time moves on by itself; finished steps can be reopened from the list. Add-on services are the `name="addon"` checkboxes in index.html; they have no prices yet, so the form says the price is confirmed with the booking. The last step plays the wash finale (`washScene()`) with the customer's own car. It validates in the browser but **doesn't send anywhere yet**: connect it to Formspree, Netlify Forms or your booking system (see the `TODO` in script.js).
- **Secret 10% off**: a detailer character peeks in the first time a visitor clicks into Name, Phone or Email. Collecting his envelope takes 10% off every price (packages, form options, bay prices) and adds `discount = 10% off (secret envelope)` to the request. The choice is saved in the browser (`localStorage` key `rippa-secret-10`). To see him again while testing, clear that key or the site data. The logic is `initDeal()` in script.js; the bubble text and envelope wording are in index.html.
- **Booking days and times**: edit `HOURS` (opening hours per weekday), `WINDOWS` (morning, midday, afternoon) and `MONTHS_AHEAD` above `initForm()` in script.js. Closed days and windows outside opening hours can't be picked. Keep them the same as the hours in the Contact section.
- **Colours**: the theme is #FE2E4B on neutral black. The shades are the `--red-*`, `--gloss` and `--gloss-btn` variables at the top of styles.css; the car scene's own colours are in `initRoad()` in script.js.
