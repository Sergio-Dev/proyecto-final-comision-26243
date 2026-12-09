import { 
    collection, 
    doc, 
    getDoc, 
    getDocs, 
    setDoc, 
    updateDoc, 
    deleteDoc,
    where, query
} from "firebase/firestore"
import { db } from "../firestore/config"

const productsRef = collection(db, "products")

export const readProducts = async () => {
    const res = await getDocs(productsRef)
    

    return res.docs.map( (doc) => ({
        ...doc.data(),
        id: doc.id
    }) )
}

export const readOnSaleProducts = async() => {
    const q = query(productsRef, where("isOnSale", "==", true))
    const res = await getDocs(q)

    return res.docs.map( (doc) => ({
        ...doc.data(),
        id: doc.id
    }) )
}

export const createProduct = async (product) => {
    const { id, ...dataProduct } = product;

    if (!id?.trim()) {
        throw new Error("El ID es obligatorio.");
    }

    const idLimpio = id.trim();
    const docRef = doc(db, "products", idLimpio);
    const documentoExistente = await getDoc(docRef);

    if (documentoExistente.exists()) {
        return null;
    }

    await setDoc(docRef, dataProduct);

    return { ...dataProduct, id: idLimpio };
};

export const updateProduct = async (product) => {
    const { id, ...dataProduct } = product;

    if (!id?.trim()) {
        throw new Error("El ID es obligatorio.");
    }

    const idLimpio = id.trim();
    const docRef = doc(db, "products", idLimpio);

    await updateDoc(docRef, dataProduct);

    return { ...dataProduct, id: idLimpio };
};

export const deleteProduct = async (id) => {
    const idLimpio = id.trim()
    const docRef = doc(db, "products", idLimpio);

    await deleteDoc(docRef);
};
