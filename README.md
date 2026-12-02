# SVIST Website Redirection SPA

A responsive React + Vite landing page that informs visitors that the SVIST website has moved and automatically redirects them to **https://svist.ac.in** after five seconds.

## Requirements

- Node.js 18.0 or later
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Create a production build

```bash
npm run build
npm run preview
```

The production website is generated in the `dist/` folder.

## Change the destination or countdown

Open `src/App.jsx` and edit:

```js
const TARGET_URL = "https://svist.ac.in";
const REDIRECT_SECONDS = 5;
```

## Add the official SVIST logo

The current project uses a typographic SVIST placeholder in the header. To use the official approved logo:

1. Copy your logo image into `public/`, for example `public/svist-logo.png`.
2. Open `src/App.jsx`.
3. Replace the `<div className="brand-mark">...</div>` element with:

```jsx
<img className="brand-image" src="/svist-logo.png" alt="SVIST logo" />
```

4. Add this CSS to `src/styles.css`:

```css
.brand-image {
  width: 54px;
  height: 54px;
  object-fit: contain;
}
```

Use an official logo file supplied by the institute; the included S mark is only a placeholder.

## Deploy to Netlify

1. Upload the project to a Git repository.
2. In Netlify, import the repository.
3. Build command: `npm run build`
4. Publish directory: `dist`

Or build locally and deploy the `dist/` folder.

## Deploy to Vercel

Import the repository into Vercel. Vite is normally detected automatically.

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

## Deploy to an Nginx server

Copy the contents of `dist/` to your web root, for example `/var/www/svist-redirect/`.

Example server block (configure the old domain and SSL certificate for your environment):

```nginx
server {
    listen 80;
    server_name old-domain.example www.old-domain.example;

    root /var/www/svist-redirect;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

Then validate and reload Nginx:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

## Important: React notice vs permanent redirect

This SPA shows a branded migration notice and then redirects visitors using browser-side JavaScript. It is appropriate when you want visitors to see the notice.

If the old domain should permanently redirect immediately, use a server-side HTTP 301 redirect instead. A 301 does not display this React page. Do not configure both behaviors on the same old-domain route.

## Project structure

```text
svist-website-redirect/
├── public/
│   └── favicon.svg
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── .gitignore
├── index.html
├── package.json
├── README.md
└── vite.config.js
```
