import React from "react";

function Navbar() {
  return (
    <nav className="navbar">
      <h3>Start Bootstrap</h3>

      <ul>
        <li>Home</li>
        <li>About</li>
        <li>Shop</li>
      </ul>

      <button className="cart"> Cart (0)</button>
    </nav>
  );
}


function Header() {
  return (
    <header className="header">
      <h1>Shop in style</h1>
      <p>With this shop homepage template</p>
    </header>
  );
}


function Product({ title, price, oldPrice, sale }) {
  return (
    <div className="card">
      {sale && <span className="badge">Sale</span>}

      <div className="img">450 × 300</div>

      <h4>{title}</h4>

      {oldPrice ? (
        <p>
          <span className="old">{oldPrice}</span> {price}
        </p>
      ) : (
        <p>{price}</p>
      )}

      <button>Add to cart</button>
    </div>
  );
}


function Footer() {
  return (
    <footer className="footer">
      Copyright  Your Website 2022
    </footer>
  );
}


export default function App() {
  return (
    <>
      <Navbar />
      <Header />

      <div className="products">
        <Product title="Fancy Product" price="$40.00" />
        <Product
          title="Special Item"
          price="$18.00"
          oldPrice="$20.00"
          sale
        />
        <Product
          title="Sale Item"
          price="$25.00"
          oldPrice="$50.00"
          sale
        />
        <Product title="Popular Item" price="$40.00" />
      </div>

      <Footer />
    </>
  );
}
