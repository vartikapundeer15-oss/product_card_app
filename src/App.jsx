import "./App.css";

function ProductCard({ name, price, inStock }) {
  return (
    <div className="card">
      <h3 className="title">{name}</h3>
      <p className="price">₹ {price}</p>

      <span className={`badge ${inStock ? "in" : "out"}`}>
        {inStock ? "In Stock" : "Out of Stock"}
      </span>
    </div>
  );
}

export default function App() {
  const products = [
    { id: 1, name: "Laptop", price: 60000, inStock: true },
    { id: 2, name: "Headphones", price: 2000, inStock: false },
    { id: 3, name: "Mobile Phone", price: 30000, inStock: true },
    { id: 4, name: "Keyboard", price: 1500, inStock: true },
  ];

  return (
    <div className="container">
      <h2>Product List</h2>

      <div className="grid">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            name={p.name}
            price={p.price}
            inStock={p.inStock}
          />
        ))}
      </div>
    </div>
  );
}
