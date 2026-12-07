import { createContext, useContext, useEffect, useState } from "react";

const UsersContext = createContext(null);

const SEED_USERS = [
    { id: 1, name: "Leanne Graham", username: "Bret", email: "leanne@april.biz" },
    { id: 2, name: "Ervin Howell", username: "Antonette", email: "ervin@melissa.tv" },
    { id: 3, name: "Clementine Bauch", username: "Samantha", email: "clementine@yesenia.net" },
];

function loadUsers() {
    try {
        const saved = localStorage.getItem("users");
        if (saved) return JSON.parse(saved);
    } catch {
        // ignore corrupt storage
    }
    return SEED_USERS;
}

export function UsersProvider({ children }) {
    const [users, setUsers] = useState(loadUsers);

    useEffect(() => {
        localStorage.setItem("users", JSON.stringify(users));
    }, [users]);

    const addUser = ({ name, username, email }) => {
        const newUser = {
            id: Date.now(),
            name: name.trim(),
            username: username.trim(),
            email: email.trim(),
        };
        setUsers((prev) => [...prev, newUser]);
        return newUser;
    };

    const updateUser = (id, { name, username, email }) => {
        setUsers((prev) =>
            prev.map((u) =>
                u.id === id
                    ? { ...u, name: name.trim(), username: username.trim(), email: email.trim() }
                    : u
            )
        );
    };

    const deleteUser = (id) => {
        setUsers((prev) => prev.filter((u) => u.id !== id));
    };

    const getUser = (id) => users.find((u) => u.id === Number(id));

    return (
        <UsersContext.Provider value={{ users, addUser, updateUser, deleteUser, getUser }}>
            {children}
        </UsersContext.Provider>
    );
}

export function useUsers() {
    const ctx = useContext(UsersContext);
    if (!ctx) throw new Error("useUsers must be used inside UsersProvider");
    return ctx;
}
