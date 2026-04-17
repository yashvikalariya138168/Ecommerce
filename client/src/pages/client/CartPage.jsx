import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { getCart, removeFromCart } from "../../state/cartStore";

export function CartPage() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(getCart());
  }, []);

  const total = useMemo(() => items.reduce((sum, x) => sum + x.price * x.quantity, 0), [items]);

  function onRemove(productId) {
    setItems(removeFromCart(productId));
  }

  return (
    <div className="stack gap-lg">
      <div className="row between">
        <h2 className="h2">Cart</h2>
        <Link className="btn btn-ghost" to="/products">
          Continue shopping
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="card">
          <div className="muted">Your cart is empty.</div>
        </div>
      ) : (
        <div className="stack gap-sm">
          {items.map((x) => (
            <div key={x.productId} className="card row between">
              <div className="stack gap-xs">
                <div className="card-title">{x.title}</div>
                <div className="muted">
                  ₹{x.price} × {x.quantity}
                </div>
              </div>
              <button className="btn btn-ghost" onClick={() => onRemove(x.productId)}>
                Remove
              </button>
            </div>
          ))}

          <div className="card row between">
            <div className="card-title">Total</div>
            <div className="price">₹{total}</div>
          </div>

          <div className="row gap-sm">
            <Link className="btn btn-primary" to="/checkout">
              Checkout
            </Link>
            <Link className="btn btn-ghost" to="/auth">
              Login/Register
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

