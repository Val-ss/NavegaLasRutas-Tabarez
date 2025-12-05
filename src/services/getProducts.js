import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase";

export async function getProducts(categoryId) {
  const productosRef = collection(db, "productos");

  let q = productosRef;

  if (categoryId) {
    q = query(productosRef, where("categoria", "==", categoryId));
  }

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}
