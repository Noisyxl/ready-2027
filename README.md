# ready.2027
Plain HTML, no build. Put this folder on Vercel as it is.

The live page is `index.html` with everything inside. The readable sources are in `src/` (`data.js` holds all text). After a change in `src/` the scripts have to be put back into `index.html`.

The door is at the end of `data.js`:
- `FOLLOW` the X account to follow (also in `lib/x.js`, or env `FOLLOW`)
- `POST` full link of your X post, if only that post should open the site

Real follow check (optional). In Vercel, Settings, Environment Variables: `X_CLIENT_ID`, `X_CLIENT_SECRET`, `SITE_URL`. In the X developer portal set the callback to `https://YOUR-SITE/api/callback`. Without the keys the site trusts the visitor.
