---
description: How to run the URNotCrazy Expo app
---

To run the app on your computer, follow these steps:

1. **Install Dependencies**
   Run this command in the project root to ensure all packages are installed:

   ```bash
   npm install
   ```

2. **Start the Development Server**
   Start the Expo dev server:

   ```bash
   npm start
   ```

3. **Open the App**
   Once the server is running, you can choose how to view the app:
   - **On your phone**: Download the **Expo Go** app from the App Store or Play Store and scan the QR code displayed in your terminal.
   - **In a Web Browser**: Press `w` in the terminal to open the web version.
   - **On an Emulator**: Press `a` for Android Emulator or `i` for iOS Simulator (requires setup).

4. **Panic Reset (Optional)**
   If you ever need to clear the local project state and start fresh:
   ```bash
   npm run reset-project
   ```
