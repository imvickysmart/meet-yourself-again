# LORE · Vedic reading preview

## Vercel links

**[Open the public Vedic reading preview](https://get-your-lore-esj6afpod-imvickysmart-livecoms-projects.vercel.app/)** · 16 personalised cards in English and Tamil with a chart explanation for each card.

[Production site](https://get-your-lore.vercel.app/) · The live site may differ from this branch.

### Earlier previews

These snapshots may require Vercel sign-in.

- [Searchable birthplace and required gender selection](https://get-your-lore-gt0wrbr5m-imvickysmart-livecoms-projects.vercel.app/)
- [Simplified gender buttons and form header](https://get-your-lore-ps1u2iwzf-imvickysmart-livecoms-projects.vercel.app/)
- [Birth date, time and birthplace layout](https://get-your-lore-6y73evbpu-imvickysmart-livecoms-projects.vercel.app/)
- [16-card deck without the cinema reveal](https://get-your-lore-bxcdzccdh-imvickysmart-livecoms-projects.vercel.app/)
- [Two-step form with the earlier cinema reveal](https://get-your-lore-8zrs5dyr4-imvickysmart-livecoms-projects.vercel.app/)

## Development

Run `node test-vedic.mjs` with Node 22 or later. Run `node preview.mjs` with VERCEL_TOKEN for a preview only. The manifest references unchanged assets by their Vercel content hashes. This branch uses the static release layout of get-lore-v2. The application is a bundled ES module in web/assets/lore17.js. Search for loreRules and loreReading.

The default calculator is approximate Lahiri with whole signs and mean lunar nodes. The unknown-time path uses local noon and omits the Moon, houses, Lagna, nakshatra and dashas. Conservative sign-edge filters exclude additional planets. Estimated positions near boundaries may be wrong. Vimshottari periods use a 365.2422 day year. The interpretation weights are editorial, not canonical or scientifically validated. Each topic combines four elemental openings and three modality endings. Birth details influence the placements. Gender and name do not assign traits.

The optional browser LanguageModel path checks for an already installed model. Only card text goes to that model. If unavailable, unsupported or slow, normal authored text is used. Accepted rewrites are cached for the tab session. Why also offers an optional local example on supporting devices.

## Optional precision adapter

Swiss Ephemeris is disabled. No license, ephemeris data or third-party binaries are included. Before enabling, resolve licensing with Astrodienst and review disclosure of UTC Julian date and coordinates to the same-origin function. Deploy optional/swiss.py as api/swiss.py with a licensed compatible Python binding and ephemeris files. Set SE_EPHE_PATH and LORE_SWISS_ENABLED=1 in that environment. Validate against independent known charts before adding a meta tag named lore-swiss with content enabled to web/index.html. Add the function and requirements to the deployment manifest when enabling. The adapter refuses missing planetary files. Existing transit estimates remain approximate.
