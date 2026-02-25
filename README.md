# GoVthFlow

A modern focus timer and task management application.

## 🚀 Quick Start

### Local Development
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```
3. Open `http://localhost:3000/app.html` in your browser.

## 📦 Deployment

This app is ready to be deployed to **Render** or **Railway**.

### Option 1: Render
1. Push your code to a GitHub repository.
2. Log in to [Render](https://render.com/).
3. Create a new **Web Service** and connect your GitHub repo.
4. Render will automatically detect the `render.yaml` file.

### Option 2: Railway (via GitHub)
1. Push your code to a GitHub repository.
2. Log in to [Railway](https://railway.app/).
3. Create a new project and select **Deploy from GitHub repo**.
4. Railway will use the `railway.json` configuration.

### Option 3: Railway CLI (No GitHub)
1. Install the Railway CLI: `npm i -g @railway/cli`
2. Login: `railway login`
3. Initialize project: `railway init`
4. Deploy: `railway up`

## 🛠️ Tech Stack
- **Frontend**: HTML5, Tailwind CSS, JavaScript (Vanilla)
- **Backend**: Node.js, Express
- **Database**: SQLite (sql.js)
- **Styling**: Modern, responsive design with custom modals
