Khamsat Dashboard

A small React + Vite admin dashboard to manage `apps` and `websites` collections in Firestore.

Run locally:

1. Open PowerShell and go to the dashboard folder:

```powershell
cd "D:\React Native Projects\Khamsat\project\dashboard"
```

2. Install dependencies and run the dev server:

```powershell
npm install
npm run dev
```

3. Open the URL shown by Vite (usually http://localhost:5173) and use the dashboard to add, edit, and delete documents in Firestore.

Notes:
- This uses your Firebase config embedded in `src/firebase.js`. Keep it private if needed.
- The dashboard writes directly to Firestore; make sure your Firestore rules allow the operations or authenticate users for production.
- The form expects fields: name, description, image (URL), link.
