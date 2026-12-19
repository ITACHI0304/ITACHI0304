# Behind the scenes

Null hosts the night shift. The three projects follow Kip’s transformation into Null. The petals come from the Hanami Blossom idea, the waveform from Retro Podcast, and the comic styling from Funk.

## Update the profile

Edit [profile.json](profile.json). Add a quoted name to the skills list, change the introduction, or edit a project. The strip wraps after three skills. Each project uses a square WebP file and a repository name under the same account.

After a push to main, the workflow rebuilds the README and artwork. For a local preview, run `node scripts/build.mjs` with Node 22 or newer and open README.md in Markdown preview. No packages are required. The cover and the Retro Podcast panel both use Null.webp. The original yellow portrait is unused. Run `node scripts/preview.mjs` to generate a local preview with clickable project links.

## Contribution blossoms

The total uses GitHub’s rolling contribution calendar. Each flower shows a day in the last week. Its stem scales with the count relative to the busiest day, and the center shows the exact number. A zero stays on the baseline. Counts include anonymized private activity when enabled. No repository names or individual events are collected. Visitors may see different daily placement from the signed-in owner.

Build profile artwork runs at 02:27, 08:27, 14:27 and 20:27 UTC, on relevant pushes, and on manual dispatch. The calendar reader uses the timezone in profile.json to include the current local date. It reads GitHub’s public calendar pages for both calendar years. If a date is missing, the build fails before publishing and leaves the last successful artwork in place.

Run `node scripts/bloom.mjs` with network access to refresh locally. To preview offline, pass the two saved calendar HTML fragments as arguments. Run `node scripts/preview.mjs` to see the result.
