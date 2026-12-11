import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../services/api';
const Context = createContext(null);
export function AuthProvider({ children }) {
    const [token, setToken] = useState(null);
    const [user, setUser] = useState(null);
    async function login(email, password) {
        const result = await api('/auth/login', { method: 'POST', body: { email, password } });
        if (!result.token)
            throw new Error('Authentication response missing token');
        setToken(result.token);
        setUser(result.user || null);
    }
    function logout() { setToken(null); setUser(null); }
    useEffect(() => { if (!token)
        return; const handler = () => logout(); window.addEventListener('portfolio-session-expired', handler); return () => window.removeEventListener('portfolio-session-expired', handler); }, [token]);
    return <Context.Provider value={{ token, user, login, logout }}>
    {children}
  </Context.Provider>;
}
export const useAuth = () => useContext(Context);
