# Saint Vincent Pallotti School, Masaka

Next.js website. Run `npm run dev`, then open http://localhost:3000.

## Where to edit
- `content/school.ts`: photos, videos, levels, fees, staff, contact details, registration classes
- `content/news.ts`: announcements and blog posts
- `public/media`: photo and video files shown on the site
- `brand`: the school logo for print, signs and documents (SVG and large PNG)
- `photos-original`: the untouched photos the school supplied (not published)

## Student applications and messages
The form at `/register` saves to `data/applications.db` on the computer running the site.
Run `npm run applications` to list them and create `data/applications.csv` for Excel.
Messages from `/contact` are saved in the same place: run `npm run messages`.
Nothing is emailed, so check both regularly.
This folder holds children's personal details. Keep it private and backed up; git ignores it.

Hosts without a permanent disk (such as Vercel) will not keep this file. Before
deploying there, connect a hosted database in `lib/applications.ts`.

## Before going live
1. Put the real amounts in `registrationFee` and `fees`, then set `feesConfirmed = true`.
2. Correct the staff roles and add names and photos.
3. Add the phone number, email and website address in `content/school.ts`.
4. Confirm permission to use the photos, especially those showing children.
5. Have the school check the level descriptions, blog posts and term dates.
