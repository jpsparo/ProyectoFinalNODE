// Firebase Admin initialization for server-side access to Firestore
import admin from 'firebase-admin';
import dotenv from 'dotenv';


dotenv.config();


const projectId = process.env.FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
let privateKey = process.env.FIREBASE_PRIVATE_KEY || '\n';


// Sometimes newlines are escaped; fix them
if (privateKey && privateKey.includes('\\n')) {
privateKey = privateKey.replace(/\\n/g, '\n');
}


if (!admin.apps.length) {
admin.initializeApp({
credential: admin.credential.cert({
projectId,
clientEmail,
privateKey
})
});
}


export const db = admin.firestore();