import {
    collection, 
    getDocs,

} from "firebase/firestore";
import { db } from "../firestore/config";

const teamRef = collection(db, "team")

export const readTeamMembers = async() => {
    const res = await getDocs(teamRef)

    return res.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id
    }))
}
