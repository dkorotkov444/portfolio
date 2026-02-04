
# Dmitri Korotkov Portfolio Website

This repository contains a static, responsive portfolio website for Dmitri Korotkov, built with HTML, CSS, and JavaScript. It showcases full stack, frontend, and mobile development projects, and provides professional background, downloadable resources, and contact information.

## Features

- **Home Page (`index.html`)**: Introduction, professional summary, and a detailed skills grid (Backend, Frontend, Mobile, Additional Technologies).
- **About Page (`html/about.html`)**: Professional profile, downloadable CV, consulting one-pager, and certifications.
- **Work Page (`html/work.html`)**: Interactive carousel of project cards, each with live demo, source code, tech stack badges, and case study links. Projects include:
  - REEL Movie App (React/Node.js, full stack)
  - Meet Event Finder (React PWA)
  - KINO Movie App (Angular)
  - Chat Demo App (React Native)
  - Pokedex (Vanilla JS)
- **Case Study (`html/case-study.html`)**: In-depth technical and design writeup for the REEL Movie App.
- **Contact Page (`html/contact.html`)**: Contact form (Formspree), direct email, and location info.
- **Accessibility**: Semantic HTML, alt text, keyboard navigation, and optional tota11y accessibility helper (`js/tota11y.min.js`).
- **Responsive Design**: Mobile-first layout, Bootstrap 5, and custom CSS for all screen sizes.
- **Downloadable Resources**: CV, consulting one-pager, and certificates in `files/`.


## Project Structure

```text
portfolio/
├── index.html                # Home page
├── README.md                 # Project documentation
├── css/
│   ├── styles.css            # Editable source stylesheet
│   └── style.production.css  # Production-ready, autoprefixed CSS (output)
├── files/                    # Downloadable PDFs (CV, one-pager, certificates)
│   ├── KOROTKOV_Interim_Program_Director_en.pdf
│   ├── one-pager.pdf
│   └── cf-certificates.pdf
├── html/
│   ├── about.html            # About & resources
│   ├── work.html             # Project portfolio
│   ├── case-study.html       # REEL project case study
│   └── contact.html          # Contact form
├── img/                      # Images, screenshots, icons
│   └── ...
├── js/
│   ├── site.js               # Site-wide JavaScript (modals, back-to-top, etc.)
│   └── tota11y.min.js        # Accessibility developer tool (optional)
├── .gitattributes            # Git settings
├── styleint.config.js        # Stylelint configuration for CSS linting
```

## CSS Workflow

- All custom styles are in `css/styles.css` (edit this file).
- Uses CSS variables for easy theming and Bootstrap 5 for layout and components.
- For most use cases, no build step is required; you can edit `styles.css` directly.
- For production or maximum browser compatibility, process `styles.css` with [PostCSS](https://postcss.org/) and [Autoprefixer](https://github.com/postcss/autoprefixer) (and optionally [cssnano](https://cssnano.co/)) to generate `style.production.css`.
- **Recommended order for production:**
   1. Edit `css/styles.css` (source of truth)
   2. Run Stylelint to check for errors: `npx stylelint css/styles.css`
   3. Run PostCSS with Autoprefixer: `npx postcss css/styles.css --use autoprefixer -o css/style.production.css`
   4. (Optional) Minify with cssnano: `npx postcss css/style.production.css --use cssnano -o css/style.production.min.css`
   5. Reference `css/style.production.css` in your HTML for deployment
- Use [Stylelint](https://stylelint.io/) with the provided config (`styleint.config.js`) to ensure code quality and consistency.


## How to Run Locally or Publish

No build step is required. You can:

1. **Open `index.html` directly in your browser** (for local preview).
2. **Serve with a static server** (recommended for full routing support):

   ```sh
   npx serve -s . -l 8000
   ```
   Then open [http://localhost:8000/index.html](http://localhost:8000/index.html)

3. **Publish on GitHub Pages**:
   - Push this repository to GitHub.
   - In your repo settings, enable GitHub Pages (set source to the root or `/docs` folder).
   - Your site will be available at `https://<username>.github.io/<repo>/`.

## Editing & Customization

- **Projects**: Edit `html/work.html` to add or update project cards.
- **Skills/Content**: Update `index.html` and `about.html` for skills, profile, and downloadable resources.
- **Styles**: Edit `css/styles.css` for custom styles, then build and use `css/style.production.css` in your HTML.
- **JS**: Edit `js/site.js` for modal and UI logic.
- **Images**: Place new images/screenshots in `img/`.
- **PDFs**: Place new resources in `files/` and update links in `about.html`.


## Accessibility & Linting

- Semantic HTML5 structure for all pages
- All images have descriptive `alt` text for screen readers
- Modals are keyboard accessible (focus management, ESC to close, ARIA attributes)
- Navigation is accessible via keyboard and screen readers
- Uses [tota11y](https://khan.github.io/tota11y/) (`js/tota11y.min.js`) for accessibility checks
- Color contrast and font sizes are chosen for readability
- Forms use proper labels and validation
- CSS is linted with [Stylelint](https://stylelint.io/) using `styleint.config.js`
- For further improvements: consider adding a focus trap library for robust modal accessibility, and use `inert` or set `aria-hidden` on main content when modals are open to prevent screen reader confusion

## License

This project is for personal portfolio use. See individual project repos for their respective licenses.



