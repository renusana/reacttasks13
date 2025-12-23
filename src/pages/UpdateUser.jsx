// To put (update) the data fro api

import { useParams } from "react-router-dom";
import api from "../api/axiosConfig";

const UpdateUser = () => {
    const { id } = useParams();

    const updateUser = async () => {
        try {
            const res = await api.put(`/users/${id}`, {
                name: "Updated Name"
            });
            console.log("Updated:", res.data);
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <>
            <h2>Update User {id}</h2>
            <button onClick={updateUser}>Update</button>
        </>
    );
};

export default UpdateUser;
