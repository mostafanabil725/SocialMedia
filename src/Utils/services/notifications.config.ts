import { initializeApp, cert, getApps, getApp } from "firebase-admin/app";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const serviceAccount = JSON.parse(
  readFileSync(
    resolve("./src/config/social-app-13332-firebase-adminsdk-fbsvc-3dcf523e17.json"),
    "utf-8"
  )
);

export const firebaseApp =
  getApps().length > 0
    ? getApp()
    : initializeApp({
        credential: cert(serviceAccount),
    });
