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
Each one is also emailed to the address in `MAIL_TO`.
This folder holds children's personal details. Keep it private and backed up; git ignores it.

Hosts without a permanent disk (such as Vercel) will not keep this file. Before
deploying there, connect a hosted database in `lib/applications.ts`.

## Email
Settings are in `.env.local` (private, ignored by git):
- `MAIL_TO`: who receives messages and registrations
- `MAIL_USER`: the Gmail account that sends them
- `MAIL_PASS`: a Google App Password for that account, not its normal password.
  Turn on 2-Step Verification, then create one at https://myaccount.google.com/apppasswords

Run `npm run mail-test` to check it, then restart the site. Emails that cannot be
sent wait in the database and are tried again every 10 minutes.

## Before going live
1. Put the real amounts in `registrationFee` and `fees`. The site shows XXXXXX for any amount still set to `null`.
2. Correct the staff roles and add names and photos.
3. Add the school email and website address in `content/school.ts`.
4. Confirm permission to use the photos, especially those showing children.
5. Have the school check the level descriptions, blog posts and term dates.

## Photo credits
Nibishaka J. Baptiste and Pacis TV Rwanda, via the Pallottine Missionary Sisters; Fondation Amani.
