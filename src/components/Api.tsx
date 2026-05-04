import { useState, useEffect } from "react";
import { generateCustomId } from "../utils/generateId";
import "../App.css";


interface Product {
  id: number;
  customId?: string;
  title: string;
  description: string;
  price: number;
  category: string;
  thumbnail: string; 
  rating: number;
  stock: number;
}

interface ApiProps {
  goBack: () => void;
}

function Api({ goBack }: ApiProps) {
  const [productList, setProductList] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const fetchData = async () => {
    try {
      const response = await fetch("https://dummyjson.com/products?limit=100");
      const data = await response.json();
      
      
      const productsWithCustomId = data.products.map((product: Product) => ({
        ...product,
        customId: generateCustomId(), 
      }));

      setProductList(productsWithCustomId);
    } catch (error) {
      console.log("API Error", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  
  const filteredProducts = productList.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="dashboard">
      <h1>Products Dashboard</h1>

      <button className="btn-volver" onClick={goBack}>
        Go back
      </button>

      <br />

      <input
        type="text"
        className="buscador"
        placeholder="Type a product name..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      <div className="grid-personajes">
        {filteredProducts.map((product) => (
          <div key={product.customId} className="tarjeta">
            <img src={product.thumbnail} alt={product.title} />
            <h3>{product.title}</h3>
            <p>${product.price} - {product.category}</p>

            <button
              className="btn-descripcion"
              onClick={() => setSelectedProduct(product)}
            >
              Description
            </button>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <div className="modal-fondo" onClick={() => setSelectedProduct(null)}>
          <div className="modal-contenido" onClick={(e) => e.stopPropagation()}>
            <button
              className="btn-cerrar"
              onClick={() => setSelectedProduct(null)}
            >
              X
            </button>
            <img src={selectedProduct.thumbnail} alt={selectedProduct.title} />
            <h2>{selectedProduct.title}</h2>
            <p><strong>Price:</strong> ${selectedProduct.price}</p>
            <p><strong>Category:</strong> {selectedProduct.category}</p>
            <p><strong>Rating:</strong> ⭐ {selectedProduct.rating}</p>
            <p><strong>Stock:</strong> {selectedProduct.stock} units</p>
            <p style={{ marginTop: "10px", fontSize: "14px" }}>
              {selectedProduct.description}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Api;