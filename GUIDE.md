# Behind the scenes

Null hosts the night shift. The three projects follow Kip’s transformation into Null. The petals come from the Hanami Blossom idea, the waveform from Retro Podcast, and the comic styling from Funk.

## Update the profile

Edit [profile.json](profile.json). Add a quoted name to the skills list, change the introduction, or edit a project. The strip wraps after three skills. Each project uses a square WebP file and a repository name under the same account.

After a push to main, the workflow rebuilds the README and artwork. For a local preview, run `node scripts/build.mjs` with Node 22 or newer and open README.md in Markdown preview. No packages are required. The cover and the Retro Podcast panel both use Null.webp. The original yellow portrait is unused. Run `node scripts/preview.mjs` to generate a local preview with clickable project links.

## Seasonal cover

The cover follows the local date in the profile.json timezone and switches by itself on the first build of a new season.

| Season | Dates | Cover |
|---|---|---|
| Winter | December to February | Snow, icy sky and white rooftops |
| New Year | December 31 to January 2 | Fireworks, confetti, a ringing clock and a ribbon with the new year |
| Spring | March to May | Cherry blossoms, the original cover |
| Monsoon | June to September | Rain and puddles |
| Autumn | October and November | Falling leaves and an orange sky |

Dates and artwork live in scripts/season.mjs. To preview another day, run `PROFILE_DATE=2027-07-15 npm run build` and then `npm run preview`. Run `npm run build` again afterwards to return to today's cover.

## Tower Raid

Each tower shows one day of activity over the last week. Taller towers indicate more contributions. The large badges show exact counts, with dates underneath. Empty pads mark days with no activity. The top bar shows the week's total and its best day.

Null targets active dates in order, and the matching badge turns cyan. Bigger days take more hits: POW! for a small day, WHAM! for a medium one and KBOOM! for a big one. Each hit shows its damage, which adds up to the day's count, and knocks floors off the tower. The best day is the red boss tower. It is always fought last, has its own health bar, fires twice at the ship before the ship gets above it, and the most recent day wins a tie. Fallen towers leave smoking rubble and rebuild floor by floor after the raid. The numbers stay visible throughout, and reduced motion leaves all towers intact.

Null's glasses turn red with the boss alarm, flash with every shot and turn gold when the rank lands, and he shouts a line for that rank. The ship then flies a victory lap with a double barrel roll.

The raid ends with a rank for the week. Either column earns it:

| Rank | Contributions | Active days |
|---|---|---|
| S | 50 or more | 7 |
| A | 25 or more | 5 |
| B | 10 or more | 3 |
| C | 1 or more | 1 |

Hit strength, damage, boss attacks, timing and ranks live in scripts/raid.mjs. The drawing lives in scripts/orbit.mjs. Each chart gets its own file name, and the last eight stay in assets so pages opened before an update keep working. assets/recent-charts.json lists them. The chart publishes daily counts and the annual total. No repository names or individual events are requested.

For the owner's private contribution totals, add a classic personal access token with only `read:user` as the repository Actions secret `PROFILE_TOKEN`. Renew it when it expires. Never commit the token. The workflow queries the authenticated viewer's contribution calendar, verifies the login, and uses the dates and counts GitHub returns. Dropped connections, rate limits and server errors are tried up to three times. An invalid token or incomplete response stops publication. Without a token the workflow warns and uses the public calendar, which may group private activity differently.

Build profile artwork is scheduled every 15 minutes, on pushes to main, and on manual dispatch (with an optional flag to skip the calendar fetch). Pull requests run a read-only verification workflow. The calendar reader uses the timezone in profile.json to include the current local date, and fails before publishing if any date is missing.

Run `npm run chart` with network access to refresh the chart locally. To work offline, pass the saved calendar HTML fragments to `node scripts/orbit.mjs` as arguments. Then `npm run check` runs every test, rebuilds the README and artwork, and verifies the result. `npm run preview` writes preview.html. Any file in scripts ending in `test.mjs` is picked up automatically, here and in both workflows.

## Automatic refresh timer

Profile refresh timer uses the 15-minute wait rule on the GitHub environment `profile-refresh-timer`. After the wait the GitHub Actions bot requests the next timer and a fresh build on main. These automatic runs show up as workflow dispatches by github-actions[bot]. The timer uses only the built-in Actions token. Only the artwork job reads PROFILE_TOKEN.

An hourly schedule restarts a stopped timer. The original artwork schedule also remains active. GitHub queue time can extend the interval. A build with unchanged counts usually produces no commit. To stop the timer, disable Profile refresh timer under Actions and cancel its outstanding run. Keep the environment wait rule enabled while the workflow is active.
