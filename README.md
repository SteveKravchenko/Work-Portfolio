# Steve Kravchenko: portfolio

A one-page, space-themed portfolio with a dark and a light theme. Plain HTML, CSS and JavaScript: nothing to install or build.

**See it:** double-click `index.html`.

## Edit the content

All text lives in `js/content.js`. Empty a list to hide that section.

| To do this | Change this in `js/content.js` |
| --- | --- |
| Show the Upwork button | `person.upwork`: paste the profile link |
| Change or hide the tour button at the top | `person.tour`: the video, its poster and length. Delete it to hide the button |
| Move a project to another field | the project's `type`: `fullstack`, `mobile`, `data`, `ai` or `woocommerce`. A field's filter button appears once it has a project |
| Change the words after the field, such as Healthcare | the project's `labels` |
| Add an Upwork review | the project's `feedback`: rating, client name and title, date, and their exact words. The card then shows an "Upwork project" label, and the review appears when the project is opened and in Testimonials |
| Add phone screenshots | put files in `images/` and list them in the project's `phones` |
| Add a code button to a project | the project's `code`: paste the GitHub link |
| Add a live app or demo button | the project's `live` or `demo`: paste the link |
| Make a project a large card | the project's `wide: true` |
| Keep a project as a hidden reminder | the project's `draft: true`, with notes in `todo`. Open `index.html?drafts` to see drafts; delete both fields to publish |
| Use real screenshots instead of a drawing | put files in `images/` and list them in the project's `images` |
| Change a reviewer's picture | the review's `photo`: a square image, 200 px or larger |
| Show the original behind a review | the review's `screenshot`: adds a "View original" button |
| Change the Upwork badges | `person.badges` |
| Change the results around the satellite at the top | `satellite`: four short results, in this order: left wing (data), antenna (AI), ground link (devices), right wing (apps) |
| Put a portrait at the top instead | `person.photo`: a square image |
| Change the colours | `theme.dark` and `theme.light`. The logo follows them too |
| Open in the light theme by default | in `index.html`, change `data-theme="dark"` to `data-theme="light"` on the `<html>` tag at the top. A visitor's own choice still wins |

The page title and description for Google and link previews are at the top of `index.html`.

## Linking this from Upwork

The site shows no email, phone, LinkedIn or contact form on purpose. Check that anything you add (screenshots, a resume, demo sites) has no contact details either.

## Put it online

The site is served by GitHub Pages from the `main` branch at https://stevekravchenko.com. The `CNAME` file holds the domain; every push to `main` goes live within a few minutes. There is no build command.

The link preview picture is `images/preview.jpg` (1200 × 630). Replace it after changing the top of the page.

## Credits

Fonts: Inter and JetBrains Mono (SIL Open Font License). Icons: Lucide (ISC) and Simple Icons (CC0). The Upwork and LinkedIn logos belong to their owners and only mark where a review was written.
