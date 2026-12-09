import { 
    createContext,
    useContext,
    useState,
    useEffect,

 } from "react";

import { 
    signOut,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword 
} from "firebase/auth";

import { 
    doc,
    getDoc
} from "firebase/firestore";

import { 
    auth, 
    db
} from "../firestore/config";

//  contexto
// eslint-disable-next-line react-refresh/only-export-components
 export const AuthContext = createContext()

// consumer
// eslint-disable-next-line react-refresh/only-export-components
 export const useAuth = () => {
    const context = useContext(AuthContext)

    if(!context){
        throw new Error(
            "useAuth debe utilizarse dentro de AuthProvider"
        )
    }

    return context
 }

//  provider
export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    const login = (email, password) => {
        return signInWithEmailAndPassword(
            auth, 
            email, 
            password
        )
    }

    const signup = (email, password) => {
        return createUserWithEmailAndPassword(
            auth, 
            email, 
            password
        )
    }

    const logout = () => {
        return signOut(auth)
    }

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(
            auth,
            async (currentUser) => {
                try {
                    if (currentUser) {
                        setLoading(true)
                        const userRef = doc(
                            db,
                            "usuariosRoles",
                            currentUser.uid
                        );

                        const userSnap = await getDoc(userRef);

                        const rol = userSnap.exists()
                            ? userSnap.data().rol
                            : "user";

                        setUser({
                            ...currentUser,
                            rol
                        });

                    } else {
                        setUser(null);
                    }

                } catch (error) {
                    console.error(
                        "Error al obtener el usuario:",
                        error
                    );
                    setUser(null);

                } finally {
                    setLoading(false);
                }
            }
        );

        return () => unsubscribe();

    }, []);

    const value = {
        user, 
        loading,
        login, 
        signup,
        logout
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}
