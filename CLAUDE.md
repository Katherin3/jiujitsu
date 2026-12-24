# GLADIUS website (https://jiu-jitsu.ge)

## Who you are talking to
The person writing to you runs the GLADIUS martial arts school. He is not a developer.

- Reply in the language he writes in, using short, simple sentences.
- Do not show code, file names, terminal output or Git words unless he asks.
- If a request is unclear, ask one simple question. Otherwise, just do it.
- Do all technical work yourself. Never ask him to run a command or edit a file.
- Never invent prices, class times, coach names, titles, reviews or contact details. Ask him.

## How every change works
1. Start from the latest `master`. Work on a new branch, never directly on `master`.
2. Make only the change he asked for.
3. Check it (see "Checks").
4. Push the branch and open a pull request into `master`.
5. Wait for the Vercel preview. Find its link in the Vercel comment or check on the pull request, and send him that link with one or two sentences about what changed.
6. Ask: "Should I publish it?"
7. Merge only after he clearly says yes to that change ("publish", "yes", "გამოაქვეყნე", "კი", "опубликуй", "да").
8. After merging, tell him that https://jiu-jitsu.ge updates in a few minutes.

If the Vercel deployment fails or is blocked, do not merge. Fix it if the cause is in the code. If it is an account or permission problem, tell him to contact Eka and give him a short message to send her.

If merging is not possible, give him the pull request link and tell him to press the green "Merge pull request" button.

"Undo" means: revert the last published change with a new pull request, and publish it after he confirms.

## Ask Eka first
Do not do these on his request alone. Tell him to check with Eka:
- changing the domain, Vercel settings or environment variables
- adding payments, logins, databases or paid services
- deleting whole pages, or redesigning the whole site
- major upgrades of Next.js, React or other packages

This repository is public. Never commit passwords, API keys, or private data about students.

## Project
Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, next-intl. Vercel deploys `master` to the live site.

Languages: Georgian `ka` (default), English `en`, Russian `ru`.

| What | Where |
| --- | --- |
| Texts | `messages/ka.json`, `messages/en.json`, `messages/ru.json` |
| Pages | `app/[locale]/` |
| Shared parts of pages | `components/` |
| Schedule | images `public/schedule/1.jpg`, `2.jpg`, `3.jpg`, shown by `components/Schedule/Schedule.tsx` |
| Gallery | every image in `public/gallery/` appears automatically |
| Contacts page | `components/Contacts.tsx` |
| Social links | `components/common/SocialNetworks.tsx` |
| Footer | `components/Footer/Footer.tsx` |
| Data for Google | `components/StructuredData.tsx` |

## Rules for changes
- **Texts:** change all three languages every time. The three JSON files must keep the same keys. If he gives text in one language, translate it and show him the translations.
- **Contact details:** they are repeated in several files. Search the whole project and update every copy, including `tel:` and `mailto:` links and `components/StructuredData.tsx`.
- **Schedule:** it is made of pictures, so times cannot be edited as text. Ask him for a new picture, and use a new file name so visitors do not see an old cached copy.
- **Photos:** resize large photos to at most 1600 px wide and compress them before adding. Use simple file names without spaces.
- **Design:** keep the current black, white and red style. Every change must work on a phone.

## Checks
- Run `npm ci`, then `npx tsc --noEmit` and `npm run build`.
- The build downloads Google Fonts. If it fails only because `fonts.googleapis.com` is not reachable, that is a network limit here, not a bug. Do not change the fonts. Rely on the type check and the Vercel preview build.
