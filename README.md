# Jerlin Joy — Terminal Portfolio

A full-stack portfolio web application with a minimal Linux terminal-style interface for Jerlin Joy, a Backend Software Engineer.

## Tech Stack

- **Frontend:** Next.js, React, TypeScript, Tailwind CSS, xterm.js
- **Backend:** Next.js API Routes (Controllers & Services Architecture)
- **Deployment:** Docker

## Features

- Real interactive terminal (`xterm.js`)
- Commands: `help`, `about`, `skills`, `experience`, `projects`, `project <name>`, `resume`, `contact`, `clear`, `whoami`, `theme`, `sudo hire jerlin`
- Blinking cursor, command history (Up/Down arrows), tab autocomplete
- Boot animation and ASCII art
- Theme switcher (green, amber, white)

## Local Development

1. Install dependencies:

    ```bash
    npm install
    ```

2. Run the development server:
    ```bash
    npm run dev
    ```

Or via Node.js locally after building:

```bash
npm run build
npm start
```

3. Open `http://localhost:3000` in your browser.

## Production Build

You can build and run using Docker:

\`\`\`bash
docker build -t terminal-portfolio .
docker run -p 3000:3000 terminal-portfolio
\`\`\`

## GitHub Pages Deployment

This project is configured out-of-the-box for GitHub Pages deployment.
A GitHub Action is included in `.github/workflows/deploy.yml` that will automatically build the Next.js static export (`out/`) and deploy it when you push to the `main` or `master` branch.

To enable this:

1. Push this code to a GitHub repository.
2. Go to your repository **Settings** > **Pages**.
3. Under **Source**, select **GitHub Actions**.

The application will automatically deploy!
