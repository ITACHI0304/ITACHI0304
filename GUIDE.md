# Behind the scenes

Null hosts the night shift. The three projects follow Kip’s transformation into Null. The petals come from the Hanami Blossom idea, the waveform from Retro Podcast, and the comic styling from Funk.

## Update the profile

Edit [profile.json](profile.json). Add a quoted name to the skills list, change the introduction, or edit a project. The strip wraps after three skills. Each project uses a square WebP file and a repository name under the same account.

After a push to main, the workflow rebuilds the README and artwork. For a local preview, run `node scripts/build.mjs` with Node 22 or newer and open README.md in Markdown preview. No packages are required. The cover and the Retro Podcast panel both use Null.webp. The original yellow portrait is unused. Run `node scripts/preview.mjs` to generate a local preview with clickable project links.

## Midnight Run

The skyline shows the latest 56 days. Read the four rows from the back to the front, left to right within each row. Inactive roofs are flat. Tower heights use a logarithmic scale, and the number on each roof gives the exact count. Null jumps between the highest roofs in each column. Reduced motion pauses the animation.

The yearly strip uses GitHub’s 53 calendar columns, Sunday first. Each square represents one day. The total sums those daily counts, including anonymized private activity when enabled on the profile. No repository names or individual events are collected. Visitors may see different daily placement from the signed-in owner.

Build profile artwork runs at 02:27, 08:27, 14:27 and 20:27 UTC, on relevant pushes, and on manual dispatch. The calendar reader uses the timezone in profile.json to include the current local date. It reads GitHub’s public calendar pages for both calendar years. If a date is missing, the build fails before publishing and leaves the last successful artwork in place.

Run `node scripts/skyline.mjs` with network access to refresh locally. To preview offline, pass the two saved calendar HTML fragments as arguments. Run `node scripts/preview.mjs` to see the result.
