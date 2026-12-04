# A park in two shifts

Where did census volunteers record foraging, and how did its share compare between morning and afternoon? Open the two prints, then switch from foraging to climbing. Across the park, the direction of the difference changes. [Explore the dashboard](https://yuchi-wang02.github.io/ink-and-motion/applications/dashboard/)

## Drawing the park

The reader first sees the outline of a park. Look closer and the outline separates into individual field observations. Each dot occupies the recorded latitude and longitude of one sighting. Both prints use the same north-up, locally equirectangular projection, center, extent and scale. The gaps show where this census placed fewer points. Overlapping sightings can cover one another.

Rust ink marks a positive observation of the selected behavior. All other records in that shift and survey band appear in gray-green. Choosing another behavior changes the ink. Choosing another band changes the population counted in both maps and in the comparison table. The fixed map extent keeps the part of the park being examined in place.

## Reading the counts

The Squirrel Census supplied the 2018 Central Park Squirrel Census — Squirrel Data, distributed by the NYC Open Data portal. This snapshot includes every one of its 3,023 sighting rows, collected on 11 days from October 6 through October 20, 2018. The CSV carries the assigned squirrel ID, coordinates, date, shift, foraging, climbing, running, eating and original hectare. All four behavior fields have a recorded Boolean value in every row. The assigned ID has 3,018 distinct values, so the record count uses rows. [Source and field dictionary](https://data.cityofnewyork.us/d/vfnx-vebw) · [Full source CSV](https://data.cityofnewyork.us/api/views/vfnx-vebw/rows.csv?accessType=DOWNLOAD) · [Reviewed fields for all sightings](sightings.csv)

| Behavior | Morning · 1,347 sightings | Afternoon · 1,676 sightings |
| --- | ---: | ---: |
| Foraging | 601 (44.6%) | 834 (49.8%) |
| Climbing | 340 (25.2%) | 318 (19.0%) |
| Eating | 296 (22.0%) | 464 (27.7%) |
| Running | 327 (24.3%) | 403 (24.0%) |

Each percentage divides a count of true flags by all sighting rows in that shift and selected band. A row can contain several behaviors. Differences are calculated before rounding. For foraging, 100 × (834/1676 − 601/1347) rounds to 5.1 percentage points. These observational shares are sensitive to volunteer coverage and detection. The dashboard supports questions about where volunteers saw behaviors. The park’s underlying squirrel population and changes in its behavior would require a different study.

The three editorial survey bands use the numeric row of the source hectare grid. South covers 01–14, middle 15–28 and north 29–42. The source distinguishes AM and PM. The displayed times of day inherit those two categories.

## Making and checking the interaction

A first browser proof used a ruler marked 0.83 km. Replacing it with a one-kilometer ruler made the same distance easier to compare across the gutter. At phone width the initial compass and scale type shrank with the map. The revised proof enlarges the guide type at that size and keeps the two maps together.

An independent read of the original city CSV was compared against the rendered page for all 16 behavior and band combinations. Every foreground count, total plotted points, shift percentage, percentage-point difference and comparison-table value matched. The page also passed keyboard selection and reset, reduced-motion selection, and layout checks at viewport widths of 320, 390, 768 and 1,280 pixels. The preview is cropped from the working desktop page. [Authored component](source/DashboardContent.jsx) · [Styles](source/dashboard.css)

The downloaded full-source CSV had SHA-256 digest `947d5e9f0206a552b8e48a400eab09e5ec8d0d73922fd6d8d37376d2ecf00b2a`. The packaged webpage runs as a read-only Data dashboard and loads the reviewed snapshot from its sibling JSON file. To use the site locally, serve the repository’s `docs` directory with an HTTP server and visit `/applications/dashboard/`. The CSV also opens directly in a spreadsheet.

Source records retain their attribution to the Squirrel Census and NYC Open Data. Instrument Serif uses the SIL Open Font License. The bundled runtime carries separate third-party notices. [Font license](../../media/instrument-serif/OFL.txt) · [Runtime notices](THIRD_PARTY_NOTICES.txt)
