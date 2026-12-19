# Behind the scenes

Null hosts the night shift. The three projects follow Kip’s transformation into Null. The petals come from the Hanami Blossom idea, the waveform from Retro Podcast, and the comic styling from Funk.

## Update the profile

Edit [profile.json](profile.json). Add a quoted name to the skills list, change the introduction, or edit a project. The strip wraps after three skills. Each project uses a square WebP file and a repository name under the same account.

After a push to main, the workflow rebuilds the README and artwork. For a local preview, run `node scripts/build.mjs` with Node 22 or newer and open README.md in Markdown preview. No packages are required. The cover and the Retro Podcast panel both use Null.webp. The original yellow portrait is unused. Run `node scripts/preview.mjs` to generate a local preview with clickable project links.
