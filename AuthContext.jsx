import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [member, setMember] = useState(null);
    const [token, setToken] = useState(null);
    const [role, setRole] = useState(null);

    const login = (memberData, userToken, userRole) => {
        setMember(memberData);
        setToken(userToken);
        setRole(userRole);
    };

    const logout = () => {
        setMember(null);
        setToken(null);
        setRole(null);
    };

    return (
        <AuthContext.Provider
            value={{
                member,
                token,
                role,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}