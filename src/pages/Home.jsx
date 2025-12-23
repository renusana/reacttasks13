// To fetch the data from api

// Task 1: Introduction of axios
// Axios is a popular JavaScript library used to make HTTP requests from the browser and Node.js.
// It simplifies communicating with APIs by providing an easy - to - use, promise - based interface for sending requests like GET, POST, PUT, and DELETE.

// Advantages of Axios over fetch()

// Automatic JSON Handling
// Better Error Handling
// Requests & Response Interceptors
// Automatic Time out support

import api from "../api/axiosConfig";
import { useEffect } from "react";

const Home = () => {

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await api.get("/posts");
                console.log("Home Data:", res.data);
            } catch (error) {
                console.log("Error:", error);
            }
        };

        fetchData();
    }, []);

    return <h1 style={{ color: "red" }}>Welcome to Axios Practice App</h1>;
};

export default Home;
