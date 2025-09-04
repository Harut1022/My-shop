import { useState } from 'react'
import { useEffect } from 'react'
// import բոլոր էջեերը և կոմպոնենտները 
import Header from './components/header.jsx'
import Footer from './components/footer.jsx'
import Products from './pages/product.jsx'
import Category from './pages/category.jsx'
import Cart from './pages/cart.jsx'
import Order from './pages/order.jsx'
import axios from 'axios'

import ProductItem from './pages/productItem.jsx'
//import սթայլերը
import './App.css'
// import Routing 
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom"



function App() {
  const [products, setProducts] = useState([]);
  const [cart,setCart] = useState({
  userId: null,
  items: [],
  totalAmount: 0,
  createdAt: "2025-09-03T11:25:44.760Z"
  })
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState("");
  // useEffect(()=>{
  //   axios.get(`http://localhost:3001/api/cart/${}`)
  // })
  
  useEffect(() => {
    // Սերվերի query (backend API)
    axios.get("http://localhost:3001/api/products")
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
   }, []);
   useEffect(()=>{
    let storedId = localStorage.getItem("userId");
 
    if(storedId){
      setUserId(storedId)
    }else{
      axios.post(`http://localhost:3001/api/addUser`)
      .then((res)=>{
        setUserId(res.data.userId)
        
        localStorage.setItem("userId",res.data.userId)

      })
    }
    

  }, []);
  //երբ UserId ին կլինի կբերի քարտի տվյալները 
  useEffect(() => {
    if (userId) {
      axios.get(`http://localhost:3001/api/cart/${userId}`)
        .then((res) =>{
          setCart(res.data)
        })
        .catch((err) => console.error("Error fetching cart:", err));
    }
  }, [userId]);




  function Layout({ children }) {
  return (
    <>
      <Header count={cart?.items?.length || 0}/>
      <main>{children}</main>
      <Footer />
    </>
  );
}



const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Layout>
        <Products items = {products} />
      </Layout>
    ),
  },
  {
    path: "/category",
    element: (
      <Layout>
        <Category items = {[]}/>
      </Layout>
    ),
  },
  {
    path: "/category/:category",
    element: (
      <Layout>
        <Category items = {[]}/>
      </Layout>
    ),
  },
  {
    path: "/cart",
    element: (
      <Layout>
        <Cart bucket = {cart} />
      </Layout>
    ),
  },
  {
    path: "/order",
    element: (
      <Layout>
        <Order />
      </Layout>
    ),
  },
    {
    path: "/products/:id",
    element: (
      <Layout>
        <ProductItem />
      </Layout>
    ),
  },
]);

    return <>
    <RouterProvider router={router} />;
    </>
    
      
  
  
}

export default App
