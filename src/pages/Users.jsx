// Get the data from users useEffect and useState

import { useEffect, useState } from "react";
import api from "../api/axiosConfig";

const Users = () => {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const loadUsers = async () => {
            try {
                const res = await api.get("/users");
                setUsers(res.data);
            } catch (err) {
                console.log(err);
            }
        };

        loadUsers();
    }, []);

    return (
        <>
            <h2>Users List</h2>
            {users.map(user => (
                <p key={user.id} style={{ color: "purple", fontSize: "18px", fontWeight: "bold" }}>{user.name}</p>
            ))}
        </>
    );
};

export default Users;
