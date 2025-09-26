import { NavLink } from 'react-router-dom'
import '../style/home.css'
import { useState } from 'react'

import ProductList from '../components/product/productList'
export default function Home (){
    const [category, setCategories] = useState([
        "All","Kitchen","Electronics","Fashion","Coffe Mug","Running Shoes","Wireless Mouse"
    ])
    return <main className="main">
  <section className="hero-box">
    <h1>Welcome to My Shop</h1>
    <p>Լավագույն ապրանքները՝ հենց այստեղ</p>
  </section>

  
  <section className="products">
    <div className="filter-buttons">
        {
            category.map(cat =><button key={cat} className="filter-btn">{cat}</button> )
        }

    </div>

    <ProductList/>
  </section>
</main>

}
