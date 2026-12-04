# Ador Birthday Surprise Website

A responsive static birthday website. Before **14 December 2026, 12:00 AM Bangladesh time**, it shows a live Days / Hours / Minutes / Seconds countdown. From that moment onward, it automatically switches to the birthday celebration and stays there.

## 1. Open in VS Code
1. Extract the ZIP file.
2. Open VS Code.
3. Choose **File → Open Folder** and select `bts-birthday-surprise`.
4. Open `index.html` and preview it with the VS Code **Live Server** extension (or open `index.html` in your browser).

## 2. Add your sister's photos
The supplied project already includes 14 photos named `sister-1.jpeg` through `sister-7.jpeg` and `sister-9.jpeg` through `sister-15.jpeg`. The upload did not contain `sister-8.jpeg`; the website has been adjusted so it does not request that missing file. Keep the existing `assets` folder and filenames unchanged.

## 3. Personalise the text
Open `index.html` and search for `BTS` to change the nickname. Edit the birthday letter in the `message-card` section. The current message is written from a brother.

## 4. Publish with GitHub Pages
1. Sign in to GitHub and create a **new public repository**, for example `bts-birthday-surprise`.
2. Upload **all files and folders inside** this project folder (not the ZIP itself). Keep `index.html` at the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then click **Save**.
6. Wait for GitHub Pages to publish. Your link will look like `https://YOUR-USERNAME.github.io/bts-birthday-surprise/`.
7. Open the published link on your phone to test it, then send it to your sister.

## Important date behaviour
The script switches at the exact instant 14 December 2026, 00:00 Asia/Dhaka (13 December 2026, 18:00 UTC). It uses an absolute timestamp and does not depend on the visitor's device timezone. After the birthday starts, the countdown is hidden permanently for that date and the birthday screen is shown.

## Before sending
- Replace the four photos.
- Edit the name/nickname and message.
- Test the countdown before publishing.
- Keep the repository public for the simplest free GitHub Pages setup.
