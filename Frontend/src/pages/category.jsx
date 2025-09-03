import React from "react";
import "../style/category.css";
import "../App.css";
import { useEffect,useState} from "react";
import { Link } from "react-router-dom";

// import { FaTshirt, FaMobileAlt, FaLaptop, FaCouch, FaAppleAlt } from "react-icons/fa";

function Category({  }) {
    const [category, setCategories] = useState([]);
    const [loading,setLoading] = useState(true)
    useEffect(() => {
    // Սերվերի query (backend API)
    fetch("http://localhost:3001/api/category")
      .then((res) => res.json())
      .then((data) => {
        setCategories(data);
        setLoading(false)
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false)
      });
  }, []);


  return (
    <div className="category-container">
      <h1 className="category-title">🗂️ Categories</h1>

      {loading ? (
        <div className="loading-container">
        <div className="loader"></div>
        </div>
    ) : category.length === 0 ? (
        <div className="empty-category">
          {/* <FaTags className="empty-icon" /> */}
          <p>Այս պահին կատեգորիաներ չկան 😔</p>
        </div>
      ) : (
    
        <div className="category-grid">
                {category.map((cat, index) => (
                    <Link to ={`/category/${cat.id}`}
                        key={cat.id}
                        className="category-card animate-item"
                        style={{ animationDelay: `${index * 0.05}s` }}
                        >
                        <img src = {cat.img} className="category-img"/>
                        <h3>{cat.name}</h3>

                        
                    </Link>
                ))}
        </div>
      )}
    </div>
  );


  
  
}

export default Category;
