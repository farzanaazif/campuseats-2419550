import { collection, doc, onSnapshot, query, where, writeBatch } from 'firebase/firestore'
import { db } from '../firebase.js'
 
// Every subscribe function returns an unsubscribe function for useEffect cleanup.
export function subscribeToVendors(onData, onError) {
  return onSnapshot(
    collection(db, 'vendors'),
    (snapshot) => onData(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError,
  )
}
 
export function subscribeToVendor(vendorId, onData, onError) {
  return onSnapshot(
    doc(db, 'vendors', vendorId),
    (snap) => onData(snap.exists() ? { id: snap.id, ...snap.data() } : null),
    onError,
  )
}
 
// Menus are a subcollection: vendors/{vendorId}/menu/{itemId}
export function subscribeToMenu(vendorId, onData, onError) {
  // TODO 1: copy subscribeToVendors, but listen to collection(db, 'vendors', vendorId, 'menu')
  // Hint: map each doc to ({ id: d.id, vendorId, ...d.data() }) so the cart knows the vendor.
  return onSnapshot(
    collection(db, 'vendors', vendorId, 'menu'),
    (snapshot) => 
        onData(snapshot.docs.map((d) => ({ id: d.id, vendorId, ...d.data() }))),
    onError,
  )
}

// Personal feature (Digit 0): Search a vendor's menu by one lowercase keyword.
// Uses Firestore query: where('keywords', 'array-contains', word). The vendor's menu items must have a `keywords` array field for this to work.
export function subscribeToMenuSearch(vendorId, word, onData, onError) {
  // Clean input: remove extra spaces and force lowercase to match stored keywords
  const term = word.trim().toLowerCase()
  const menuCol = collection(db, 'vendors', vendorId, 'menu')

  // If search box is empty, listen to the whole menu (no filter).
  // Otherwise, filter menu items whose `keywords` array contains `term`.
  const q = term
    ? query(menuCol, where('keywords', 'array-contains', term))
    : menuCol

  // onSnapshot keeps the filtered list live when Firestore changes in the console
  return onSnapshot(
    q,
    (snapshot) =>
      onData(snapshot.docs.map((d) => ({ id: d.id, vendorId, ...d.data() }))),
    onError,
  )
}
 
// One-off: copy public/api/vendors.json into Firestore. A batch writes all or nothing.
export async function seedDemoData(vendors) {
  const batch = writeBatch(db)
  for (const { menu, id, ...vendor } of vendors) {
    batch.set(doc(db, 'vendors', id), vendor)
    for (const { id: itemId, ...item } of menu) {
      batch.set(doc(db, 'vendors', id, 'menu', itemId), {
        ...item,
        // B6: add a lowercase `keywords` array to every menu item for array-contains search.
        // Example: "Nasi Lemak Ayam" -> ["nasi", "lemak", "ayam"]
        // If the JSON already has keywords, keep them.
        keywords: item.keywords ?? item.name.toLowerCase().split(/\s+/),
      })
    }
  }
  await batch.commit()
}