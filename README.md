# The Healthy Wok

Hebrew RTL classroom ordering demonstration. The six-step flow is welcome, base, vegetables, protein, sauce/toppings, drinks, followed by review and simulated confirmation.

Plain HTML, CSS, and JavaScript with local assets. No dependencies, build step, accounts, analytics, payments, personal-data collection, or order submissions. State and mock order numbers exist only in memory. Refresh or start a new order to clear selections.

## Run locally

Open `index.html`, or run `python -m http.server 4173 --bind 127.0.0.1` in the repository root and open `http://127.0.0.1:4173/`.

## Menu and application

`menu-data.js` is the single editable menu model. The dish price equals the selected protein price plus one optional drink. Base, vegetables, sauce, and toppings are included. Price examples: chicken + soda = ILS 58; salmon + Bazalet Double Bock = ILS 82; tofu/seitan without a drink = ILS 45.

`app.js` handles validation, navigation, summary editing, totals, simulated checkout, and reset. `styles.css` contains the responsive green, orange, and cream design. All asset references are relative for repository subpaths.

## Artwork and publication

All runtime artwork is newly created for this project in `assets/illustrations/`. See [ASSET_PROVENANCE.md](ASSET_PROVENANCE.md) for provenance and generation prompts. No supplied presentation images, cropped references, product photographs, or other uncleared artwork are used or included. Drink brand names remain menu labels; generic beverage artwork does not reproduce branded packaging or imply endorsement.

The publication allowlist includes only application files, `.nojekyll`, `.gitignore`, this README, the provenance document, and required illustrations. Design references, academic source material, local tests, test results, and unused assets stay local.

For GitHub Pages, select the `main` branch and repository root in Settings > Pages. Verify the actual HTTPS URL reported by GitHub and test the full ordering flow on a phone before generating a QR code. Confirmation is always simulated and never sends an order to a kitchen.
