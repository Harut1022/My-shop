import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../../services/productService";
import ProductItem from "./productItem";




export default function ProductList() {
    const [products,setProducts] = useState([])
    useEffect( () => {
       
        const fetchData = async () =>{
        const prod= await getProducts()
        setProducts(prod)
        }
        fetchData()
    },[])
  return (
        <div className="product-list">
            {
                products.map(prod => <ProductItem/>)
            }
        </div>
  );
}

