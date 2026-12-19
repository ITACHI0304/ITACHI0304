# Behind the scenes

Null hosts the night shift. The three projects follow Kip’s transformation into Null. The petals come from the Hanami Blossom idea, the waveform from Retro Podcast, and the comic styling from Funk.

## Update the profile

Edit [profile.json](profile.json). Add a quoted name to the skills list, change the introduction, or edit a project. The strip wraps after three skills. Each project uses a square WebP file and a repository name under the same account.

After a push to main, the workflow rebuilds the README and artwork. For a local preview, run `node scripts/build.mjs` with Node 22 or newer and open README.md in Markdown preview. No packages are required. The cover and the Retro Podcast panel both use Null.webp. The original yellow portrait is unused. Run `node scripts/preview.mjs` to generate a local preview with clickable project links.

## Midnight Run

The skyline uses the last 365 days returned by GitHub’s GraphQL contribution calendar. Each diagonal is a week, starting with Sunday at the back. Time advances to the right. Inactive days stay flat. Towers use a logarithmic height scale so quieter days remain visible alongside busy ones. The header sums the actual daily counts. Null runs across the highest roof in each week. The distant skyline is scenery.

GitHub Actions rebuilds the scene daily at 02:27 UTC, on relevant pushes and on manual runs of Build profile artwork. It uses the built-in repository token. Counts can differ from an account owner’s signed-in view because of private activity. The script rejects incomplete calendars and keeps the last published scene if a refresh fails.

To preview with a saved public GitHub contribution calendar fragment, run `node scripts/skyline.mjs calendar.html` and then `node scripts/preview.mjs`. Reduced motion keeps Null on a rooftop and pauses the petals.
