import { initializeApp } from 'firebase/app';
import { getFirestore, collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc, query, orderBy } from 'firebase/firestore';
import { getStorage, ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyCSGKFSmj3zF3vNIsULpKxB2s6gpvDgaGY",
  authDomain: "shrohat-1f2a1.firebaseapp.com",
  projectId: "shrohat-1f2a1",
  // Use the appspot.com bucket name (this is the correct default bucket format)
  storageBucket: "shrohat-1f2a1.appspot.com",
  messagingSenderId: "212746426843",
  appId: "1:212746426843:web:924643e19716e8a0302ffe"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);

export function subscribeCollection(collectionName, callback) {
  const q = query(collection(db, collectionName), orderBy('name'));
  return onSnapshot(q, (snapshot) => {
    const items = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
    callback(items);
  }, (err) => {
    console.error('onSnapshot error', err);
  });
}

export function addItem(collectionName, payload) {
  return addDoc(collection(db, collectionName), payload);
}

export async function uploadImage(file, path) {
  if (!file) throw new Error('No file provided for upload');
  const ref = storageRef(storage, path);
  // uploadBytes handles small files fine; consider uploadBytesResumable for large files
  try {
    await uploadBytes(ref, file);
    const url = await getDownloadURL(ref);
    return url;
  } catch (err) {
    console.error('uploadImage error', err);
    // rethrow so callers can show a user-friendly message
    throw err;
  }
}

export function updateItem(collectionName, id, payload) {
  const ref = doc(db, collectionName, id);
  return updateDoc(ref, payload);
}

export function deleteItem(collectionName, id) {
  const ref = doc(db, collectionName, id);
  return deleteDoc(ref);
}

export default db;