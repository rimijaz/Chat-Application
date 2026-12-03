# Firebase Setup Instructions

## 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or select existing project
3. Follow the setup steps

## 2. Enable Authentication

1. In Firebase Console, go to "Authentication" 
2. Click "Get started"
3. Under "Sign-in method", enable "Email/Password"
4. Save the settings

## 3. Get Firebase Config

1. In Firebase Console, go to Project Settings (gear icon)
2. Under "Your apps", click the web app icon (</>)
3. Copy the firebaseConfig object
4. Replace the config in `src/lib/firebase.ts` with your actual config

## 4. Update Firebase Configuration

Replace the demo config in `src/lib/firebase.ts`:

```typescript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id"
}
```

## 5. Run the Application

```bash
npm run dev
```

Now you can:
- Register new users with email and password
- Login existing users
- Users stay logged in across page refreshes
- Secure logout functionality

## Features

- Firebase Authentication integration
- Email/Password authentication
- Persistent login sessions
- Error handling for auth failures
- Beautiful UI with Tailwind CSS
