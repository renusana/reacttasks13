// To post the data from api

import api from "../api/axiosConfig";
import { useState } from "react";

const CreateUser = () => {
    const [name, setName] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post("/users", { name });
            console.log("Created:", res.data);
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <>
            <h2>Create User</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter Name"
                    onChange={(e) => setName(e.target.value)}
                    style={{ padding: "10px" }}
                />
                {" "}
                <button type="submit" style={{ backgroundColor: "green", color: "white", padding: "10px" }}>Create</button>
            </form>
        </>
    );
};

export default CreateUser;
