import React, { createContext, useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { io } from 'socket.io-client';
import { auth } from '../firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true);

    const api = useMemo(() => {
        const instance = axios.create({
            baseURL: 'http://localhost:5001/api',
        });

        instance.interceptors.request.use(config => {
            if (token) config.headers.Authorization = `Bearer ${token}`;
            return config;
        });

        return instance;
    }, [token]);

    // Centralized Socket.io instance
    const socket = useMemo(() => {
        return io('http://localhost:5001');
    }, []);

    // Manual login mechanism for explicitly calling /firebase-sync passing additional profile data
    const login = async (firebaseUser, registerPayload = {}) => {
        const freshToken = await firebaseUser.getIdToken(true);
        setToken(freshToken);

        const response = await axios.post('http://localhost:5001/api/auth/firebase-sync', registerPayload, {
            headers: { Authorization: `Bearer ${freshToken}` }
        });
        
        setUser(response.data);
        return response.data;
    };

    const logout = async () => {
        await signOut(auth);
        setUser(null);
        setToken(null);
    };

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                try {
                    const currentToken = await firebaseUser.getIdToken();
                    setToken(currentToken);
                    
                    // Sync with MongoDB silently on every load to get latest roles
                    const { data } = await axios.post('http://localhost:5001/api/auth/firebase-sync', {}, {
                        headers: { Authorization: `Bearer ${currentToken}` }
                    });
                    setUser(data);
                } catch (error) {
                    console.error("Firebase Sync error on load:", error);
                    setUser(null);
                }
            } else {
                setUser(null);
                setToken(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []); 

    return (
        <AuthContext.Provider value={{ user, token, api, socket, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
