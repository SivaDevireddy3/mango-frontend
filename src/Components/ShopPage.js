import React, { useEffect, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { getAllMangoes } from './api';
import MangoCard from './MangoCard';
import './ShopPage.css';

const SORTS = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Name A-Z', value: 'name' },
];

const ShopPage = () => {
  const [mangoes, setMangoes] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('newest');
  const [maxPrice, setMaxPrice] = useState(5000);

  useEffect(() => {
    getAllMangoes()
      .then(r => { setMangoes(r.data); setFiltered(r.data); })
      .catch(() => { })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = [...mangoes];
    if (search) result = result.filter(m =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.description?.toLowerCase().includes(search.toLowerCase())
    );
    result = result.filter(m => m.price <= maxPrice);
    if (sort === 'price_asc') result.sort((a, b) => a.price - b.price);
    else if (sort === 'price_desc') result.sort((a, b) => b.price - a.price);
    else if (sort === 'name') result.sort((a, b) => a.name.localeCompare(b.name));
    setFiltered(result);
  }, [search, sort, maxPrice, mangoes]);

  return (
    <div className="shop-page">
      {/* Header */}
      <div className="shop-header">
        <div className="container">
          <h1>Our Mango Collection</h1>
          <p>Hand-picked varieties from India's finest orchards</p>
        </div>
      </div>

      <div className="container shop-layout">
        {/* Filters Sidebar */}
        <aside className="filters">
          <div className="filter-card">
            <h3><SlidersHorizontal size={16} /> Filters</h3>

            <div className="filter-group">
              <label>Max Price: ₹{maxPrice}</label>
              <input
                type="range" min="100" max="5000" step="50"
                value={maxPrice}
                onChange={e => setMaxPrice(Number(e.target.value))}
                className="price-range"
              />
              <div className="range-labels"><span>₹100</span><span>₹5000</span></div>
            </div>

            <div className="filter-group">
              <label>Sort By</label>
              <div className="sort-options">
                {SORTS.map(s => (
                  <button
                    key={s.value}
                    className={`sort-btn ${sort === s.value ? 'active' : ''}`}
                    onClick={() => setSort(s.value)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <button className="btn-secondary reset-btn" onClick={() => { setSearch(''); setSort('newest'); setMaxPrice(5000); }}>
              Reset Filters
            </button>
          </div>
        </aside>

        {/* Products */}
        <div className="products-area">
          <div className="search-bar">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search mangoes..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className="results-info">
            {loading ? 'Loading...' : `${filtered.length} varieties found`}
          </div>

          {loading ? (
            <div className="product-grid">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="skeleton" style={{ height: 380, borderRadius: 20 }} />
              ))}
            </div>
          ) : filtered.length > 0 ? (
            <div className="product-grid">
              {filtered.map(m => <MangoCard key={m.id} mango={m} />)}
            </div>
          ) : (
            <div className="empty-state">
              <span>🥭</span>
              <h3>No mangoes found</h3>
              <p>Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShopPage;