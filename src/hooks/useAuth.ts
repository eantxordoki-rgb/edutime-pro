import { useState, useEffect } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, getDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { auth, db } from '../firebase';

export interface AuthState {
    user: User | null;
    loading: boolean;
    isAuthorized: boolean;
    error: string | null;
}

export const useAuth = () => {
    const [authState, setAuthState] = useState<AuthState>({
        user: null,
        loading: true,
        isAuthorized: false,
        error: null,
    });

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (!currentUser) {
                setAuthState({
                    user: null,
                    loading: false,
                    isAuthorized: false,
                    error: null,
                });
                return;
            }

            try {
                // Check if user exists in 'professors' collection
                // 1. First implementation: Check by specific document ID (if ID is email)
                // 2. Second implementation: Query collection where email field matches

                // We'll use a query for flexibility (assuming documents don't have emails as IDs necessarily)
                const professorsRef = collection(db, 'professors');
                const q = query(professorsRef, where("email", "==", currentUser.email));
                const querySnapshot = await getDocs(q);

                if (!querySnapshot.empty) {
                    setAuthState({
                        user: currentUser,
                        loading: false,
                        isAuthorized: true,
                        error: null,
                    });
                } else {
                    // Alternatively, you might want to allow them to be "authenticated" but not "authorized"
                    // For this specific request, we want to block them.
                    setAuthState({
                        user: currentUser,
                        loading: false,
                        isAuthorized: false,
                        error: "Acceso denegado. Tu cuenta no está registrada como profesor autorizado.",
                    });
                }
            } catch (err: any) {
                console.error("Error verifying access:", err);
                setAuthState({
                    user: currentUser,
                    loading: false,
                    isAuthorized: false,
                    error: "Error verificando permisos. Por favor intenta más tarde.",
                });
            }
        });

        return () => unsubscribe();
    }, []);

    return authState;
};
