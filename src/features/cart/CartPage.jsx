import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateQty, removeFromCart } from "../features/cart/cartSlice";
import { Link } from "react-router-dom";

export default function CartPage(){
  const items = useSelector(s => s.cart.items);
  const dispatch = useDispatch();
  const total = items.reduce((t,i) => t + i.price * i.qty, 0);

  if (items.length === 0) return <div style={{padding:20}}>Cart is empty. <Link to="/products">Shop now</Link></div>;

  return (
    <div style={{ padding:20 }}>
      <h2>Your cart</h2>
      <div>
        {items.map(item => (
          <div key={item.id} style={{ display:'flex', gap:12, alignItems:'center', marginBottom:12 }}>
            <img src={item.image} alt={item.name} style={{ width:72, height:72, objectFit:'cover' }} />
            <div style={{ flex:1 }}>
              <div>{item.name}</div>
              <div>₹{item.price}</div>
            </div>
            <input type="number" value={item.qty} min={1} onChange={(e)=>dispatch(updateQty({id:item.id, qty:Number(e.target.value)}))} style={{ width:64 }} />
            <button onClick={()=>dispatch(removeFromCart(item.id))}>Remove</button>
          </div>
        ))}
      </div>
      <div style={{ marginTop:20 }}>
        <strong>Subtotal: ₹{total}</strong>
        <div style={{ marginTop:8 }}>
          <Link to="/checkout"><button>Proceed to Checkout</button></Link>
        </div>
      </div>
    </div>
  );
}
