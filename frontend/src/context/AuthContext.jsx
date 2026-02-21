import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            // Decode token or fetch user info from API
            // For now, simple mock
            setUser(JSON.parse(localStorage.getItem('user')));
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        // API call to backend
        // const res = await axios.post('/api/auth/login', { email, password });
        // For now, mock success
        const mockUser = { id: 1, name: 'John Doe', email, role: 'user' };
        setUser(mockUser);
        localStorage.setItem('token', 'mock-token');
        localStorage.setItem('user', JSON.stringify(mockUser));
        return mockUser;
    };

    const signup = async (data) => {
        // API call to backend
        // const res = await axios.post('/api/auth/signup', data);
        const mockUser = { id: Date.now(), ...data };
        setUser(mockUser);
        localStorage.setItem('token', 'mock-token');
        localStorage.setItem('user', JSON.stringify(mockUser));
        return mockUser;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
