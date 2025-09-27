import React, { createContext, useEffect, useState, ReactNode } from "react";user: User | null;loading: boolean;login: (email: string, password: string) => Promise<void>;register: (payload: { email: string; password: string; name?: string }) => Promise<void>;logout: () => void;};


export const AuthContext = createContext<AuthContextType | undefined>(undefined);


const TOKEN_KEY = "app_token"; // if backend uses httpOnly cookie, you won't need this key


export const AuthProvider = ({ children }: { children: ReactNode }) => {
const [user, setUser] = useState<User | null>(null);
const [loading, setLoading] = useState(true);


useEffect(() => {
// try to load token from localStorage and fetch profile
const token = localStorage.getItem(TOKEN_KEY);
if (!token) {
setLoading(false);
return;
}


apiGetProfile(token)
.then((u) => setUser(u))
.catch(() => {
localStorage.removeItem(TOKEN_KEY);
setUser(null);
})
.finally(() => setLoading(false));
}, []);


const login = async (email: string, password: string) => {
setLoading(true);
const { token, user: u } = await apiLogin(email, password);
// Prefer httpOnly cookie from backend for security. This example stores token in localStorage.
localStorage.setItem(TOKEN_KEY, token);
setUser(u);
setLoading(false);
};


const register = async (payload: { email: string; password: string; name?: string }) => {
setLoading(true);
const { token, user: u } = await apiRegister(payload);
localStorage.setItem(TOKEN_KEY, token);
setUser(u);
setLoading(false);
};


const logout = () => {
localStorage.removeItem(TOKEN_KEY);
setUser(null);
};


return (
<AuthContext.Provider value={{ user, loading, login, register, logout }}>
{children}
</AuthContext.Provider>
);
};