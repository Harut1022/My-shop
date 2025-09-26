import axios from "axios";

const API_URL = "http://localhost:3001/api/cart"
export const getCart = async (userId) =>{
    try{
        const res = await axios.get(`${API_URL}/${userId}`)
        return res.data
    }catch (err){
        console.log("Error ",err)
        throw(err)
    }

}