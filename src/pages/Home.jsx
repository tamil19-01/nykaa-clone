import React from "react";
import { Link } from "react-router";

export default function Home(){
  return (
    <div style={{ padding: 20 }}>
      <h1>Nykaa Clone Home</h1>
      <p><Link to="/products">Shop all products</Link></p>
    </div>
  );
}
