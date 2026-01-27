
  # Aviation Flight Planning Dashboard

  This is a code bundle for Aviation Flight Planning Dashboard. The original project is available at https://www.figma.com/design/GFt7RLzbBh8VXPWJN21ZwA/Aviation-Flight-Planning-Dashboard.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.
 
  ## Firebase Setup

   - **Install:** run `npm install firebase` (or `npm i` if you updated `package.json`).
   - **Create env file:** copy `.env.example` to `.env` and fill in your Firebase project's values.
   - **Vite usage:** keys must be prefixed with `VITE_` so they are available as `import.meta.env.VITE_...`.
   - **Initialization:** the app imports `src/firebase.ts` on startup; you can import `auth` and `db` from `src/firebase.ts`.

  Example `.env` values:

  ```
  VITE_FIREBASE_API_KEY=ABCD1234...
  VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
  VITE_FIREBASE_PROJECT_ID=your-project-id
  VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
  VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
  VITE_FIREBASE_APP_ID=1:123:web:abcd
  ```

  After adding your `.env`, run `npm run dev` to start the app with Firebase enabled.
  