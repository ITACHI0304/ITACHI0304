# Behind the scenes

Null hosts the night shift. The three projects follow Kip’s transformation into Null. The petals come from the Hanami Blossom idea, the waveform from Retro Podcast, and the comic styling from Funk.

## Update the profile

Edit [profile.json](profile.json). Add a quoted name to the skills list, change the introduction, or edit a project. The strip wraps after three skills. Each project uses a square WebP file and a repository name under the same account.

After a push to main, the workflow rebuilds the README and artwork. For a local preview, run `node scripts/build.mjs` with Node 22 or newer and open README.md in Markdown preview. No packages are required. The cover and the Retro Podcast panel both use Null.webp. The original yellow portrait is unused. Run `node scripts/preview.mjs` to generate a local preview with clickable project links.

## Tower Raid

Each tower shows one day of activity over the last week. Taller towers indicate more contributions. The large badges show exact counts, with dates underneath. Empty pads mark days with no activity.

Null targets active dates in order. The matching yellow badge turns cyan, the tower breaks apart and it rebuilds. The numbers stay visible and reduced motion leaves all towers intact. The yearly total includes anonymized private activity when enabled. No repository names or individual events are collected. Visitors may see different daily placement from the signed-in owner. scripts/display-days.mjs reconciles one verified December 19–20 discrepancy while visible, preserving the total and skipping the adjustment if GitHub corrects the earlier date.

Build profile artwork is scheduled every 15 minutes, on pushes to main, and on manual dispatch. The calendar reader uses the timezone in profile.json to include the current local date. It reads GitHub’s public calendar pages for both calendar years. If a date is missing, the build fails before publishing and leaves the last successful artwork in place.

Run `node scripts/orbit.mjs` with network access to refresh locally. To preview offline, pass the two saved calendar HTML fragments as arguments. Run `node scripts/build.mjs` after generating the chart to update the artwork URLs, then `node scripts/preview.mjs` to see the result.
