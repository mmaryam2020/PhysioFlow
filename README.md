# PhysioFlow — Clinical Sanctuary

A premium, modular physiotherapy rehabilitation companion designed for precision recovery and effortless clinician-patient collaboration.

## Features Fixed & Implemented

* **Exercise Selection**: Physio can select, remove, and re-order exercises.
* **Exercise Configuration**: Physio can define exercises as "Reps Based" or "Time Based (Hold)".
* **Detailed Parameters**: Set sets, reps (or hold time), rest time (seconds), and optional notes for each exercise.
* **Program Runner**: 
  * Patient sees the current exercise.
  * Rep-based exercises have a "Complete Set" button.
  * Time-based exercises have a countdown timer with Pause/Resume options.
  * Rest phases automatically trigger between sets/exercises with countdowns and skip options.
* **Completion Tracking**: Once all exercises and sets are completed, the session is saved and marked as done.
* **Progress Dashboard**: Tracks total sessions, weekly sessions, total exercises completed, and last completion date.
* **Reminders**: A simple settings page allows patients to save a daily reminder time (saved to local storage).

## Limitations

* **Data Storage**: All data is stored in the browser's `localStorage`. This means data is local to the device and browser you are using. If you clear your browser data, your progress and programs will be lost.
* **Reminders**: The reminder setting is purely a visual saved preference. True background push notifications are not implemented to keep the app simple and avoid complex service worker logic.

## How to Run Locally

1. Open your terminal and navigate to the project directory:
   ```bash
   cd physio
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open the provided `localhost` URL in your browser.

## How to Deploy to Vercel

1. Push your code to a GitHub repository.
2. Go to your [Vercel Dashboard](https://vercel.com/dashboard) and click **Add New** -> **Project**.
3. Import your GitHub repository.
4. **Important**: Since the project is now in the root directory, Vercel should automatically detect the settings:
   * **Root Directory**: `./` (Root)
   * **Build Command**: `npm run build` or `vite build`
   * **Output Directory**: `dist`
5. Click **Deploy**. Vercel will automatically build and host the application.
