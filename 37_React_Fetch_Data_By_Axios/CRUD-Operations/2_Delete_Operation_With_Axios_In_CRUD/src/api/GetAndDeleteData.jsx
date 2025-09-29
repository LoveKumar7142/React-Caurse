import axios from "axios";

export const api = axios.create({
    baseURL : "https://jsonplaceholder.typicode.com",
})

export const getAPI = () => {
    return api.get("/posts")
}

export const deleteApi = (id) =>{
    return api.delete(`/posts/${id}`)
}