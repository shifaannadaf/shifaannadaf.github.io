# Portfolio Website

Personal portfolio website built with React, showcasing professional background, news updates, and blog posts.

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd my-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## 📦 Building for Production

To create a production build:

```bash
npm run build
```

This creates an optimized build in the `build` folder.

## 🌐 Deploying to GitHub Pages

### Option 1: User/Organization Page (username.github.io)

If you want to deploy to `https://yourusername.github.io`:

1. **Create a repository** named `yourusername.github.io` on GitHub
2. **Update homepage in package.json** (currently set to `shifaannadaf.github.io`)
3. **Initialize git and push:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/yourusername.github.io.git
   git push -u origin main
   ```
4. **Deploy to GitHub Pages:**
   ```bash
   npm run deploy
   ```
5. **Enable GitHub Pages** in repository settings:
   - Go to Settings → Pages
   - Source should be set to `gh-pages` branch
   - Your site will be live at `https://yourusername.github.io`

### Option 2: Project Page (username.github.io/repository-name)

If you want to deploy to a project repository:

1. **Update homepage in package.json** to match your repository:
   ```json
   "homepage": "https://yourusername.github.io/repository-name"
   ```
2. Follow steps 3-5 from Option 1

### Updating Your Site

After making changes:

```bash
git add .
git commit -m "Update portfolio"
git push
npm run deploy
```

## 📝 Customization

### Update Your Information

Edit `src/App.js` to update:
- Personal information and bio
- News items
- Blog posts
- Social media links
- Resume PDF (place in `public/resume.pdf`)

### Update Profile Picture

Replace `public/profile.jpg` with your own profile picture.

### Change Repository Name

If you change the repository name, update the `homepage` field in `package.json` accordingly.

## 🛠️ Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Creates a production build
- `npm test` - Launches the test runner
- `npm run deploy` - Builds and deploys to GitHub Pages

## 📋 Dependencies

See [REQUIREMENTS.md](./REQUIREMENTS.md) for detailed dependency information.

## 👤 Author

**Shifaa Nazeersaheb Nadaf**

- GitHub: [@shifaannadaf](https://github.com/shifaannadaf)
- LinkedIn: [shifaannadaf](https://www.linkedin.com/in/shifaannadaf/)
- Email: snadaf@hawk.illinoistech.edu

---

Built with [React](https://reactjs.org/) and [Create React App](https://github.com/facebook/create-react-app).

