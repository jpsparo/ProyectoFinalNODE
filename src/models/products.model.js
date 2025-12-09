import { db } from './firebase.client.js';


const COLLECTION = process.env.PRODUCTS_COLLECTION || 'products';


export const getAll = async () => {
const snapshot = await db.collection(COLLECTION).get();
const items = [];
snapshot.forEach(doc => items.push({ id: doc.id, ...doc.data() }));
return items;
};


export const getById = async (id) => {
const doc = await db.collection(COLLECTION).doc(id).get();
if (!doc.exists) return null;
return { id: doc.id, ...doc.data() };
};


export const create = async (data) => {
// Add createdAt timestamp
const payload = { ...data, createdAt: new Date().toISOString() };
const ref = await db.collection(COLLECTION).add(payload);
const doc = await ref.get();
return { id: ref.id, ...doc.data() };
};


export const deleteById = async (id) => {
const ref = db.collection(COLLECTION).doc(id);
const doc = await ref.get();
if (!doc.exists) return false;
await ref.delete();
return true;
};