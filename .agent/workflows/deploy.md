---
description: how to deploy the GoVthFlow application
---

# Deploy GoVthFlow

Follow these steps to deploy your application to a live server.

## 1. Prepare your Repository
Make sure all your changes are committed and pushed to a GitHub repository.

## 2. Platform Options

### Choice A: Render (Easiest)
1. Go to [dashboard.render.com](https://dashboard.render.com/).
2. Click **New +** > **Web Service**.
3. Connect your GitHub repository.
4. Under **Blueprint**, ensure it's using the repository's `render.yaml`.
5. Click **Create Web Service**.

### Choice B: Railway (via GitHub)
1. Go to [railway.app](https://railway.app/).
2. Click **+ New Project** > **Deploy from GitHub repo**.
3. Select your GoVthFlow repository.
4. Click **Deploy Now**.
5. Go to the **Settings** tab of your service and click **Generate Domain** under Networking.

### Choice C: Railway CLI (No GitHub - Direct Upload)
1. **Install CLI**: Open your terminal and run `npm i -g @railway/cli`.
2. **Login**: Run `railway login`. A browser window will open for you to authenticate.
3. **Initialize**: In your project folder, run `railway init`. Choose "Empty Project" or connect to an existing one.
4. **Deploy**: Run `railway up`. This will upload your local files directly to the cloud.
5. **Set Domain**: After deployment, go to the Railway dashboard, select your project, go to **Settings**, and click **Generate Domain**.

## 3. Post-Deployment Verification
Once the deployment is finished:
1. Open the provided URL (e.g., `https://govthflow.onrender.com/app.html`).
2. Verify the splash screen appears.
3. Test adding a task and starting the timer.
4. Verify the notification sound plays on completion.

> [!NOTE]
> On free tiers, the first load might take up to a minute as the server "wakes up" from sleep.
