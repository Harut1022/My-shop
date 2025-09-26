import axios from "axios";

const API_URL = "http://localhost:3001/api/products"
export const getProducts = async () =>{
   
    try{
        const res = await axios.get(`${API_URL}`)
         console.log(res.data)
        return res.data 
       
    }catch (err){
        console.log("Error ",err)
        throw(err)
    }

}




export const getProductsById = async (id) =>{
    try{
        const res = await axios.get(`${API_URL}/${id}`)
        return res.data
    }catch (err){
        console.log("Error ",err)
        throw(err)
    }

}


export const getProductsByCategory = async (category) =>{
    try{
        const res = await axios.get(`${API_URL}/category/${category}`)
        return res.data
    }catch (err){
        console.log("Error ",err)
        throw(err)
    }

}