import admin from "firebase-admin";
import dotenv from "dotenv";

// Explicitly load .env file from your Drive path
dotenv.config({ path: "/content/drive/MyDrive/AquaGuardians/backend/.env" });

console.log("Private key found?", !!process.env.FIREBASE_PRIVATE_KEY);

const serviceAccount = {
  projectId: process.env.FIREBASE_PROJECT_ID,
  privateKey: process.env.FIREBASE_PRIVATE_KEY
    ? process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n")
    : undefined,
  clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
};

if (!serviceAccount.privateKey) {
  console.error("❌ FIREBASE_PRIVATE_KEY is missing — check .env path or syntax!");
  process.exit(1);
}

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: process.env.FIREBASE_DATABASE_URL,
});

console.log("✅ Firebase initialized successfully");

export default admin;
