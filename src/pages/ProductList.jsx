import React, { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/products/productsSlice";
import ProductCard from "../components/ProductCard";
import { useLocation } from "react-router-dom";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function ProductList() {
  const dispatch = useDispatch();
  const { items, status } = useSelector(s => s.products);
  const q = useQuery().get("q") || "";

  useEffect(() => {
    if (status === "idle") dispatch(fetchProducts());
  }, [dispatch, status]);

  const filtered = useMemo(() => {
    if (!q) return items;
    const lower = q.toLowerCase();
    return items.filter(p => p.name.toLowerCase().includes(lower) || (p.brand || "").toLowerCase().includes(lower));
  }, [items, q]);

  if (status === "loading") return <div style={{ padding: 20 }}>Loading...</div>;
  if (status === "failed") return <div style={{ padding: 20 }}>Failed to load products</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Products</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
        {filtered.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
