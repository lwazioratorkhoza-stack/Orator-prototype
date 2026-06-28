# Orator - Keeping campus connected, data or no data.

Orator is an interactive web-based prototype demonstrating a messaging system designed for students who face data cost barriers. Inspired by platforms like the Moya App, it showcases how a zero-rated connection, bluetooth mesh networking, and aggressive offline caching can keep students connected to critical lecture updates and study groups even with zero mobile data.

## Features Modeled

1. **Zero-Rated Mobile Data (Data-Free)**: Simulates the partnership with mobile network operators (MNOs) where students pay nothing ($0.00) for sending texts, and the university sponsors the data consumption through reverse billing.
2. **Bluetooth Mesh Networking**: Simulates communication on a local grid, hopping from classmate to classmate to reach a gateway without any active SIM connection or internet.
3. **Intelligent Caching & File Compression**: Automatically compresses large lecture attachments (up to 95% space reduction) and caches them in the student's browser database. Includes a **Wi-Fi Only** setting to hold large downloads in a queue until the student reaches campus.
4. **Lecturer Broadcast Portal**: Integrates a simulation dashboard representing the lecturer's interface to publish notices, timetables, and notes directly to students.
5. **Real-time Engine Logs**: Provides a live scrollable under-the-hood log showing packet transmissions, file size compressions, and sync state changes.

## How to Run the App

This prototype is built using standard, lightweight **HTML5, CSS3, and Vanilla JavaScript**. It does not require Node.js, `npm`, or any terminal servers to run!

1. Open your file explorer.
2. Navigate to the project directory:
   `C:\Users\lwazi\.gemini\antigravity\scratch\student-connect\`
3. Double-click the `index.html` file to open it instantly in any web browser (Chrome, Edge, Firefox, or Safari).

## Project Structure

- `index.html`: Layout containing the smartphone simulator and the control console.
- `style.css`: Premium layout styling (responsive screen frame, glassmorphism card skins, dark theme palette).
- `app.js`: State management script implementing routing, chats, files download queue, and networks.
