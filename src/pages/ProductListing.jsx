// src/pages/ProductListing.jsx
import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/products/productsSlice";
import { Link, useSearchParams, useParams } from "react-router-dom";
import "./css/ProductListing.css";

export default function ProductListing() {
  const dispatch = useDispatch();
  const { list, status, error } = useSelector((s) => s.products);
  const [searchParams, setSearchParams] = useSearchParams();
  const { category, subcategory } = useParams();

  // Filters and search state
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(category || searchParams.get('category') || '');
  const [selectedSubcategory, setSelectedSubcategory] = useState(subcategory || searchParams.get('subcategory') || '');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'default');
  const [priceRange, setPriceRange] = useState(searchParams.get('priceRange') || '');

  useEffect(() => {
    if (status === "idle") dispatch(fetchProducts());
  }, [dispatch, status]);

  // Update URL params when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    if (selectedCategory) params.set('category', selectedCategory);
    if (selectedSubcategory) params.set('subcategory', selectedSubcategory);
    if (sortBy !== 'default') params.set('sort', sortBy);
    if (priceRange) params.set('priceRange', priceRange);
    setSearchParams(params);
  }, [searchQuery, selectedCategory, selectedSubcategory, sortBy, priceRange, setSearchParams]);

  // Get unique categories
  const categories = useMemo(() => {
    const cats = [...new Set(list.map(p => p.category).filter(Boolean))];
    return cats.sort();
  }, [list]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = list.filter(product => {
      const matchesSearch = !searchQuery ||
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = !selectedCategory || product.category === selectedCategory;

      const matchesSubcategory = !selectedSubcategory ||
        product.title.toLowerCase().includes(selectedSubcategory.toLowerCase()) ||
        product.description?.toLowerCase().includes(selectedSubcategory.toLowerCase());

      const matchesPrice = !priceRange || (() => {
        const price = Math.round(product.price);
        switch (priceRange) {
          case 'under-500': return price < 500;
          case '500-1000': return price >= 500 && price <= 1000;
          case '1000-2000': return price >= 1000 && price <= 2000;
          case 'over-2000': return price > 2000;
          default: return true;
        }
      })();

      return matchesSearch && matchesCategory && matchesSubcategory && matchesPrice;
    });

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
        break;
      case 'name':
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        break;
    }

    return filtered;
  }, [list, searchQuery, selectedCategory, selectedSubcategory, sortBy, priceRange]);

  if (status === "loading") return <div className="container">Loading products…</div>;
  if (status === "failed") return <div className="container">Error: {error}</div>;

  return (
    <div className="product-list container">
      {/* Header */}
      <div className="pl-header">
        <h1 className="pl-title">
          {selectedSubcategory ? selectedSubcategory :
           selectedCategory ? selectedCategory :
           'All Products'}
        </h1>
        <p className="pl-count">{filteredProducts.length} products found</p>
      </div>

      {/* Filters */}
      <div className="pl-filters">
        <div className="filter-row">
          {/* Search */}
          <div className="filter-group">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>

          {/* Category Filter */}
          <div className="filter-group">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="filter-select"
            >
              <option value="">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div className="filter-group">
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="filter-select"
            >
              <option value="">All Prices</option>
              <option value="under-500">Under ₹500</option>
              <option value="500-1000">₹500 - ₹1000</option>
              <option value="1000-2000">₹1000 - ₹2000</option>
              <option value="over-2000">Over ₹2000</option>
            </select>
          </div>

          {/* Sort */}
          <div className="filter-group">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="filter-select"
            >
              <option value="default">Sort by</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="name">Name A-Z</option>
            </select>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="no-products">
          <h3>No products found</h3>
          <p>Try adjusting your filters or search terms</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('');
              setSortBy('default');
              setPriceRange('');
            }}
            className="btn primary"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="pl-grid">
          {filteredProducts.map((p) => (
            <div className="pl-card" key={p.id}>
              <Link to={`/product/${p.id}`} className="pl-image-link">
                <img src={p.image || p.img} alt={p.title} className="pl-img" />
              </Link>
              <div className="pl-body">
                <Link to={`/product/${p.id}`} className="pl-title-link">{p.title}</Link>
                <div className="pl-rating">
                  {p.rating && (
                    <>
                      <span className="stars">
                        {'★'.repeat(Math.floor(p.rating.rate))}{'☆'.repeat(5 - Math.floor(p.rating.rate))}
                      </span>
                      <span className="rating-text">({p.rating.count})</span>
                    </>
                  )}
                </div>
                <div className="pl-price">₹{Math.round(p.price)}</div>
                <div className="pl-category">{p.category}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
