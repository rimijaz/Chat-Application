import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyBqm9ropoSHlocbRhjEK3VOA13K81jc1t0",
  authDomain: "chat-application-3ded6.firebaseapp.com",
  projectId: "chat-application-3ded6",
  storageBucket: "chat-application-3ded6.firebasestorage.app",
  messagingSenderId: "127394912365",
  appId: "1:127394912365:web:8cf7df046621ecb19d0764",
  measurementId: "G-ZCC1NFQMJ4"
};
const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)

export default app
