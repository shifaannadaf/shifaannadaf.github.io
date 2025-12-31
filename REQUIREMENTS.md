# Project Requirements & Dependencies

## System Requirements

- **Node.js**: v14.0.0 or higher
- **npm**: v6.0.0 or higher (comes with Node.js)
- **Git**: For version control and deployment

## Production Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `react` | ^19.2.3 | React library for building user interfaces |
| `react-dom` | ^19.2.3 | React DOM renderer |
| `react-scripts` | 5.0.1 | Create React App build scripts and configuration |
| `web-vitals` | ^2.1.4 | Web performance metrics |

## Development Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `@testing-library/react` | ^16.3.1 | React testing utilities |
| `@testing-library/jest-dom` | ^6.9.1 | Custom Jest matchers for DOM testing |
| `@testing-library/user-event` | ^13.5.0 | Simulate user interactions in tests |
| `@testing-library/dom` | ^10.4.1 | DOM testing utilities |
| `gh-pages` | ^6.1.1 | Deploy build folder to GitHub Pages |

## Installation

To install all dependencies, run:

```bash
npm install
```

This will install all production and development dependencies listed in `package.json`.

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm start
   ```
   Opens at http://localhost:3000

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Run tests:**
   ```bash
   npm test
   ```

5. **Deploy to GitHub Pages:**
   ```bash
   npm run deploy
   ```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Project Structure

```
my-portfolio/
├── public/              # Static files
│   ├── index.html      # HTML template
│   ├── manifest.json   # PWA manifest
│   ├── profile.jpg     # Profile image
│   └── resume.pdf      # Resume PDF
├── src/                # Source code
│   ├── App.js          # Main component
│   ├── index.js        # Entry point
│   ├── index.css       # Global styles
│   └── ...
├── package.json        # Dependencies and scripts
└── README.md          # Project documentation
```

## Notes

- All dependencies are managed through `package.json`
- Use `npm install` to install dependencies
- Use `npm update` to update dependencies to latest compatible versions
- The build folder is generated and should not be committed to version control

