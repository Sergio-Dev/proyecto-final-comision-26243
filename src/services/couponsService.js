import { collection, deleteDoc, doc, getDoc, getDocs, setDoc } from "firebase/firestore";
import { db } from "../firestore/config";

const couponsRef = collection(db, "coupons")

export const readCoupons = async () => {
    const res = await getDocs(couponsRef)

    return res.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id
    }))
}

export const createCoupon = async (coupon) => {

    const {id, ...dataCoupon} = coupon
    
    if (!id?.trim()) {
        throw new Error("El ID del cupon es obligatorio.");
    }
    
    const idLimpio = id.trim()
    const docRef = doc(db, "coupons", idLimpio)
    const documentoExistente = await getDoc(docRef)

    if(documentoExistente.exists()){
        return null
    }

    await setDoc(docRef, dataCoupon)

    return { ...dataCoupon, id: idLimpio}
}

export const deleteCoupon = async (id) => {
    const idLimpio = id.trim()
    const docRef = doc(db, "coupons", idLimpio)
    
    await deleteDoc(docRef)
}
