# Behind the scenes

Null hosts the night shift. The three projects follow Kip’s transformation into Null. The petals come from the Hanami Blossom idea, the waveform from Retro Podcast, and the comic styling from Funk.

The Play Clone Hunt button jumps to the puzzle on the same page. Find one odd mascot in each row, then expand the answer to check your code. The generator picks new positions each UTC day and builds the solution at the same time.

## Update the profile

Edit [profile.json](profile.json). Add a quoted name to the skills list, change the introduction, or edit a project. The strip wraps after three skills. Each project uses a square WebP file and a repository name under the same account.

After a push to main, the workflow rebuilds the README and artwork. For a local preview, run `node scripts/build.mjs` with Node 22 or newer and open README.md in Markdown preview. No packages are required. The cover and the Retro Podcast panel both use Null.webp. The original yellow portrait is unused. Run `node scripts/preview.mjs` to generate a local preview with clickable project links and game choices.

## Read the contribution tape

Each column is a week, Sunday first. The oldest week is on the left. Dark squares mean no contributions. Purple through cyan show GitHub’s four activity levels. The scan line, spinning reels and sound bars are decorative and stop with reduced motion.

The tape uses the latest 26 calendar weeks. The initial snapshot came from the public GitHub calendar. The daily workflow uses GitHub GraphQL with the built-in Actions token. It runs at 02:27 UTC and can also be started under Actions → Refresh contribution tape. It needs permission to push to main. If a refresh fails, the previous artwork stays in place.

For an offline rebuild with a saved GitHub contributions HTML fragment, run `node scripts/tape.mjs calendar.html`. The SVGs contain no scripts or external image requests.

## Inspiration

[Snk](https://github.com/Platane/snk) inspired the moving calendar. [Tim Burgan’s chess profile](https://github.com/timburgan/timburgan) inspired the idea of a game inside the profile. Clone Hunt uses [GitHub’s collapsed sections](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/organizing-information-with-collapsed-sections) to hide the solution.
