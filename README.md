# Game Developer Portfolio

A responsive, static portfolio built with semantic HTML, CSS, and vanilla JavaScript. It can be hosted directly on GitHub Pages or Vercel without a build step.

## Local preview

Open `index.html` in a browser, or serve this folder with any static file server. Clipboard access is usually available on HTTPS or localhost.

## Update the portfolio

1. Replace the sample projects in `js/data.js`. Keep each project's `id`, `title`, `category`, `role`, `summary`, `stack`, `media`, `itchUrl`, `githubUrl`, `problem`, `solution`, `mechanics`, and `codeSnippet` fields. Categories should match one of the filter labels in `index.html`.
2. To show a project photo or screenshot, copy an optimized `.jpg`, `.png`, or `.webp` image into `assets/media/`. In that project's `media` object in `js/data.js`, set `image` to its relative path (for example, `assets/media/echoes-of-ember.jpg`) and update `alt` with a brief description. Leave `image` empty to use the built-in artwork. Project cards currently support still images; gameplay `.mp4` clips need additional video markup and JavaScript before they can be used.
3. Replace the sample GitHub and itch.io links, update the GitHub button in `index.html`, and change `hello@example.com` in `index.html` to your contact address.
4. Add your PDF resume at `assets/docs/resume.pdf` so the Download Resume button points to a real file.
5. To add your profile photo, save it as `assets/media/profile.jpg`. In `index.html`, replace the `.portrait-placeholder` div inside `.portrait-frame` with `<img class="portrait-image" src="assets/media/profile.jpg" alt="Portrait of Your Name">`. Update the alt text with your name; the image styling is already in `css/style.css`.
6. Update the wordmark, project details, and profile claims to reflect your own work before publishing.

## Deploy

### GitHub Pages

Push the site to a GitHub repository. In **Settings → Pages**, choose **Deploy from a branch**, select the branch and `/ (root)` folder, then save. The site has no build command or generated output directory.

### Vercel

Import the repository into Vercel and use the **Other** framework preset (or no framework preset). Leave the build command empty and set the output directory to `.`. Deploy the project root.

## Project structure

```text
index.html
css/style.css
js/data.js
js/main.js
assets/
  docs/
  media/
```

Google Fonts are used for Inter and JetBrains Mono with local system-font fallbacks. For a fully offline build, remove the Google Fonts links from `index.html`.
