import axios from "axios";

export const api = axios.create({
    baseURL: "https://www.omdbapi.com/"
})

export const getMovie = () =>{
    return api.get("?i=tt3896198&apikey=31257d53&s=titanic")
}