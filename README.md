# Saint Vincent Pallotti School, Masaka

Next.js website. Run `npm run dev`, then open http://localhost:3000.

## Where to edit
- `content/school.ts`: photos, videos, levels, fees, staff, contact details, registration classes
- `content/news.ts`: announcements and blog posts
- `public/media`: photo and video files shown on the site
- `brand`: the school logo for print, signs and documents (SVG and large PNG)
- `photos-original`: the untouched photos the school supplied (not published)

## Student applications and messages
Registrations from `/register` and messages from `/contact` are saved in a database and
each one is also emailed to the address in `MAIL_TO`.

- **Live site (Vercel):** the Neon database `svp-forms`, connected to the Vercel project.
  Vercel sets `DATABASE_URL` for it. Open it from Vercel: Storage → svp-forms.
- **On a computer without `DATABASE_URL`:** the file `data/applications.db`.

Run `npm run applications` or `npm run messages` to list them and create a CSV for Excel
in `data/`. They read the database named in `.env.local`. After `vercel env pull` that is
the live Neon database, and so is `npm run dev`: test entries you send locally land there.
This data holds children's personal details. Keep it private; git ignores `data/` and `.env*`.

## Email
Settings are in `.env.local` (private, ignored by git) and, for the live site, in Vercel under
Settings → Environment Variables:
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
