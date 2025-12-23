// Delete updated data from api

import { useParams } from "react-router-dom";
import api from "../api/axiosConfig";

const DeleteUser = () => {
    const { id } = useParams();

    const deleteUser = async () => {
        try {
            await api.delete(`/users/${id}`);
            console.log("User Deleted");
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <>
            <h2>Delete User {id}</h2>
            <button onClick={deleteUser}>Delete</button>
        </>
    );
};

export default DeleteUser;
