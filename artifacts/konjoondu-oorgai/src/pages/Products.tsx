import React, { useState, useRef, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Flame, ShoppingCart, Search, SlidersHorizontal, Plus, Minus, Eye, Clock, Heart } from 'lucide-react';
import { products, categories } from '@/data/products';
import type { Product, ProductSize } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { useCustomer } from '@/context/CustomerContext';
import { ThemeProvider } from '@/components/ThemeProvider';
import Navigation from '@/components/Navigation';
import ProductModal from '@/components/ProductModal';
import Footer from '@/components/Footer';

const RECENTLY_VIEWED_KEY = 'ko_recently_viewed';
const MAX_RECENT = 4;

function getRecentlyViewed(): number[] {
  try {
    const raw = localStorage.getItem(RECENTLY_VIEWED_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function addRecentlyViewed(id: number) {
  try {
    const current = getRecentlyViewed().filter(i => i !== id);
    const updated = [id, ...current].slice(0, MAX_RECENT);
    localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }
}

const API_BASE = (import.meta.env.VITE_API_URL as string | undefined) ?? '/ko-api';

interface StockEntry { productName: string; size: string; stock: number; }

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [recentIds, setRecentIds] = useState<number[]>([]);
  const [stockData, setStockData] = useState<StockEntry[]>([]);

  useEffect(() => {
    fetch(`${API_BASE}/products/stock`)
      .then(r => r.json())
      .then(d => { if (d.success) setStockData(d.stock); })
      .catch(() => {});
  }, []);

  // Load recently viewed on mount and refresh when modal closes
  useEffect(() => {
    setRecentIds(getRecentlyViewed());
  }, [selectedProduct]);

  function openProduct(product: Product) {
    addRecentlyViewed(product.id);
    setSelectedProduct(product);
  }

  const filtered = products.filter(p => {
    const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.tag.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  // Flatten: one card per size variant
  const flatItems = filtered.flatMap(p =>
    p.sizes.map(size => ({ ...p, sizes: [size] as Product['sizes'], _cardKey: `${p.id}-${size.label}` }))
  );

  const recentProducts = recentIds
    .map(id => products.find(p => p.id === id))
    .filter(Boolean) as Product[];

  return (
    <ThemeProvider defaultTheme="light">
      <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden font-sans">
        <Navigation />

        {/* Hero banner */}
        <section
          className="pt-24 sm:pt-32 pb-8 sm:pb-14 relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, hsl(142,55%,10%) 0%, hsl(142,40%,14%) 100%)' }}
        >
          <div className="absolute inset-0 opacity-[0.08]"
            style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, hsl(93,80%,60%) 0%, transparent 50%), radial-gradient(circle at 80% 50%, hsl(142,80%,50%) 0%, transparent 50%)' }} />
          <div className="container mx-auto px-6 text-center relative">
            <motion.span
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5 border"
              style={{ background: 'rgba(34,105,58,0.25)', color: 'hsl(93,72%,72%)', borderColor: 'rgba(80,180,80,0.3)' }}
            >
              🌿 FSSAI Certified · 100% Natural
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-6xl font-bold text-white mb-4"
            >
              Our Full Range
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg max-w-xl mx-auto" style={{ color: 'rgba(240,255,244,0.7)' }}
            >
              Traditional health mixes, herbal powders & natural condiments. Crafted in Thoothukudi.
            </motion.p>
          </div>
        </section>

        {/* Filters bar */}
        <div className="sticky top-0 z-40 border-b shadow-sm"
          style={{ background: 'hsl(var(--background))', borderColor: 'rgba(34,105,58,0.12)' }}>
          <div className="container mx-auto px-4 sm:px-6 py-3">
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
              <div className="relative flex-1 max-w-xs">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text" placeholder="Search products…" value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-xl border text-sm outline-none"
                  style={{ borderColor: 'rgba(34,105,58,0.2)', background: 'transparent' }}
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                {categories.map(cat => (
                  <button key={cat} onClick={() => setSelectedCategory(cat)}
                    className="px-3.5 py-1.5 rounded-full text-xs font-bold transition-all"
                    style={{
                      background: selectedCategory === cat ? 'hsl(142,55%,38%)' : 'rgba(34,105,58,0.08)',
                      color: selectedCategory === cat ? '#F0FFF4' : 'hsl(142,55%,32%)',
                    }}>
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main grid */}
        <main className="container mx-auto px-3 sm:px-6 py-6 sm:py-10">
          {filtered.length === 0 ? (
            <div className="text-center py-24 text-muted-foreground">
              <SlidersHorizontal size={40} className="mx-auto mb-4 opacity-30" />
              <p className="text-lg font-semibold">No products found</p>
              <p className="text-sm mt-1">Try a different search or category</p>
            </div>
          ) : (
            <>
              <p className="text-sm text-muted-foreground mb-6">
                {flatItems.length} variant{flatItems.length !== 1 ? 's' : ''} · {filtered.length} product{filtered.length !== 1 ? 's' : ''}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
                {flatItems.map((item, i) => {
                  const fullProduct = products.find(p => p.id === item.id) ?? item;
                  return (
                    <ProductCard key={item._cardKey} product={item} index={i}
                      onViewDetails={() => openProduct(fullProduct)} stockData={stockData} />
                  );
                })}
              </div>
            </>
          )}
        </main>

        {/* Recently Viewed */}
        {recentProducts.length > 0 && (
          <section className="border-t" style={{ borderColor: 'rgba(34,105,58,0.12)' }}>
            <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
              <div className="flex items-center gap-3 mb-8">
                <div style={{
                  width: 36, height: 36, borderRadius: 10,
                  background: 'rgba(34,105,58,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Clock size={18} color="hsl(142,55%,38%)" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">Recently Viewed</h2>
                  <p className="text-xs text-muted-foreground">Pick up where you left off</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {recentProducts.map((product, i) => (
                  <RecentCard key={product.id} product={product} index={i}
                    onViewDetails={() => openProduct(product)} />
                ))}
              </div>
            </div>
          </section>
        )}

        <Footer />
        <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      </div>
    </ThemeProvider>
  );
}

function ProductCard({ product, index, onViewDetails, stockData }: {
  product: Product; index: number; onViewDetails: () => void; stockData?: StockEntry[];
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const { addItem } = useCart();

  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const addedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (addedTimer.current) clearTimeout(addedTimer.current); }, []);

  const selectedSize: ProductSize = product.sizes[selectedSizeIdx];

  // Find stock level for selected size
  const stockEntry = stockData?.find(s => {
    const nameMatch = s.productName.toLowerCase().includes(product.name.toLowerCase()) ||
      product.name.toLowerCase().includes(s.productName.toLowerCase());
    const sizeMatch = s.size === selectedSize.label;
    return nameMatch && sizeMatch;
  });
  const stockLevel = stockEntry?.stock ?? null;
  const isLowStock = stockLevel !== null && stockLevel > 0 && stockLevel < 10;
  const isOutOfStock = stockLevel !== null && stockLevel === 0;

  function handleAdd(e: React.MouseEvent) {
    e.stopPropagation();
    addItem({
      productId: product.id,
      productName: product.name,
      size: selectedSize.label,
      price: selectedSize.price,
      image: product.image,
      tag: product.tag,
    }, qty);
    if (addedTimer.current) clearTimeout(addedTimer.current);
    setAdded(true);
    addedTimer.current = setTimeout(() => setAdded(false), 1800);
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 4) * 0.07 }}
      className="rounded-2xl overflow-hidden flex flex-col border shadow-sm hover:shadow-md transition-shadow duration-300"
      style={{ borderColor: 'rgba(34,105,58,0.12)', background: 'hsl(var(--background))' }}
    >
      {/* Image */}
      <div className="relative h-36 sm:h-56 overflow-hidden bg-muted flex-shrink-0 group">
        <img src={product.image} alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

        <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[11px] font-bold text-white shadow"
          style={{ background: 'hsl(142,55%,38%)' }}>
          {product.tag}
        </div>

        {/* Low stock / out of stock badge */}
        {isOutOfStock && (
          <div className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold shadow"
            style={{ background: 'rgba(220,38,38,0.92)', color: '#fff' }}>
            Gaali Aagidchu! 😅
          </div>
        )}
        {isLowStock && !isOutOfStock && (
          <div className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold shadow"
            style={{ background: 'rgba(245,158,11,0.92)', color: '#fff' }}>
            Only {stockLevel} left!
          </div>
        )}

        <button
          onClick={e => { e.stopPropagation(); onViewDetails(); }}
          className="absolute top-3 right-3 p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow"
          style={{ background: 'rgba(255,255,255,0.9)', color: 'hsl(142,55%,32%)' }}
          title="View details"
        >
          <Eye size={13} />
        </button>

        <div className="absolute bottom-3 left-3 flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Flame key={i} size={12}
              className={i < product.spiceLevel ? 'fill-orange-400 text-orange-400' : 'text-white/30'} />
          ))}
        </div>
      </div>

      {/* Body */}
      <div className="p-2.5 sm:p-4 flex flex-col flex-1">
        <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-0.5">
          {product.category}
        </p>
        <h3 className="text-xs sm:text-base font-bold mb-1 leading-tight line-clamp-2">{product.name}</h3>
        <p className="text-xs text-muted-foreground line-clamp-2 mb-2 sm:mb-4 leading-relaxed flex-1 hidden sm:block">
          {product.description}
        </p>

        {product.sizes.length > 1 && (
          <div className="mb-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">Size</p>
            <div className="flex gap-1.5 flex-wrap">
              {product.sizes.map((s, idx) => (
                <button key={s.label}
                  onClick={e => { e.stopPropagation(); setSelectedSizeIdx(idx); setQty(1); }}
                  className="px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all duration-150"
                  style={{
                    borderColor: selectedSizeIdx === idx ? 'hsl(142,55%,38%)' : 'rgba(34,105,58,0.15)',
                    background: selectedSizeIdx === idx ? 'rgba(34,105,58,0.1)' : 'transparent',
                    color: selectedSizeIdx === idx ? 'hsl(142,55%,38%)' : 'hsl(142,12%,32%)',
                    fontWeight: selectedSizeIdx === idx ? 700 : 600,
                  }}>
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-baseline gap-1 mb-2 sm:mb-3">
          <span className="text-lg sm:text-2xl font-bold" style={{ color: 'hsl(142,55%,38%)' }}>₹{selectedSize.price}</span>
          <span className="text-xs text-muted-foreground hidden sm:inline">/ {selectedSize.label}</span>
        </div>

        {/* Urgency alert — shown when stock is low (< 10) */}
        {isLowStock && (
          <div className="mb-3 flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold"
            style={{ background: 'rgba(239,68,68,0.08)', color: 'hsl(0,72%,44%)', border: '1px solid rgba(239,68,68,0.22)' }}>
            🔥 Only {stockLevel} left — order soon!
          </div>
        )}
        {isOutOfStock && (
          <div className="mb-3 flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold"
            style={{ background: 'rgba(107,114,128,0.08)', color: 'hsl(220,9%,42%)', border: '1px solid rgba(107,114,128,0.2)' }}>
            😅 Gaali aagiduchu, Seekiram Restock Panidivom Nanba!
          </div>
        )}

        <div className="flex items-center gap-1.5 sm:gap-2 mt-auto">
          <div className="flex items-center rounded-xl border overflow-hidden flex-shrink-0"
            style={{ borderColor: 'rgba(34,105,58,0.15)' }}>
            <button onClick={e => { e.stopPropagation(); setQty(q => Math.max(1, q - 1)); }}
              className="w-7 sm:w-8 h-9 flex items-center justify-center transition-colors hover:bg-muted text-sm"
              disabled={isOutOfStock}>
              <Minus size={12} />
            </button>
            <span className="w-6 sm:w-8 h-9 flex items-center justify-center text-sm font-bold border-x"
              style={{ borderColor: 'rgba(34,105,58,0.1)' }}>
              {qty}
            </span>
            <button
              onClick={e => { e.stopPropagation(); setQty(q => Math.min(q + 1, stockLevel !== null ? stockLevel : q + 1)); }}
              className="w-7 sm:w-8 h-9 flex items-center justify-center transition-colors hover:bg-muted text-sm"
              disabled={isOutOfStock || (stockLevel !== null && qty >= stockLevel)}>
              <Plus size={12} />
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.button
              key={added ? 'added' : 'add'}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              onClick={handleAdd}
              disabled={isOutOfStock}
              className="flex-1 h-9 flex items-center justify-center gap-1 rounded-xl text-xs font-bold transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                background: isOutOfStock ? 'hsl(220,9%,70%)' : added ? 'hsl(140,60%,38%)' : 'linear-gradient(135deg, hsl(142,55%,42%), hsl(142,55%,32%))',
                color: '#FFF9F0',
                boxShadow: isOutOfStock ? 'none' : added ? '0 4px 14px rgba(34,197,94,0.25)' : '0 4px 14px rgba(34,105,58,0.22)',
              }}>
              <ShoppingCart size={12} />
              <span className="hidden sm:inline">{isOutOfStock ? 'Out of Stock' : added ? 'Added ✓' : `Add · ₹${selectedSize.price * qty}`}</span>
              <span className="sm:hidden">{isOutOfStock ? '✕' : added ? '✓' : '+'}</span>
            </motion.button>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

function RecentCard({ product, index, onViewDetails }: {
  product: Product; index: number; onViewDetails: () => void;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-20px' });
  const { addItem } = useCart();
  const { token, apiBase } = useCustomer();
  const [added, setAdded] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const firstSize = product.sizes[0];

  async function handleWishlist(e: React.MouseEvent) {
    e.stopPropagation();
    if (!token) { window.location.href = '/account'; return; }
    if (wishlisted) return;
    try {
      await fetch(`${apiBase}/customer/wishlist`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-customer-token': token },
        body: JSON.stringify({ productId: product.id, productName: product.name, price: firstSize.price, image: product.image }),
      });
      setWishlisted(true);
    } catch { /* silent */ }
  }

  function handleQuickAdd(e: React.MouseEvent) {
    e.stopPropagation();
    addItem({
      productId: product.id,
      productName: product.name,
      size: firstSize.label,
      price: firstSize.price,
      image: product.image,
      tag: product.tag,
    }, 1);
    if (timer.current) clearTimeout(timer.current);
    setAdded(true);
    timer.current = setTimeout(() => setAdded(false), 1800);
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      onClick={onViewDetails}
      className="rounded-xl overflow-hidden border cursor-pointer group transition-all duration-200 hover:shadow-md"
      style={{ borderColor: 'rgba(34,105,58,0.12)', background: 'hsl(var(--background))' }}
    >
      {/* Image */}
      <div className="relative h-32 overflow-hidden bg-muted">
        <img src={product.image} alt={product.name}
          className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold text-white"
          style={{ background: 'hsl(142,55%,38%)' }}>
          {product.tag}
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground mb-0.5">{product.category}</p>
        <p className="text-sm font-bold leading-tight mb-2 line-clamp-1">{product.name}</p>
        <div className="flex items-center justify-between gap-2">
          <span className="text-base font-bold" style={{ color: 'hsl(142,55%,38%)' }}>₹{firstSize.price}</span>
          <div className="flex items-center gap-1.5">
            <button onClick={handleWishlist} title={wishlisted ? 'In wishlist' : 'Add to wishlist'}
              className="flex items-center justify-center w-7 h-7 rounded-lg"
              style={{ background: wishlisted ? 'rgba(239,68,68,0.1)' : 'rgba(34,105,58,0.08)', border: 'none', cursor: 'pointer' }}>
              <Heart size={12} fill={wishlisted ? '#ef4444' : 'none'} color={wishlisted ? '#ef4444' : 'hsl(142,38%,28%)'} />
            </button>
            <AnimatePresence mode="wait">
              <motion.button
                key={added ? 'done' : 'add'}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.12 }}
                onClick={handleQuickAdd}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold"
                style={{
                  background: added ? 'hsl(140,60%,38%)' : 'rgba(34,105,58,0.1)',
                  color: added ? '#fff' : 'hsl(142,55%,38%)',
                }}>
                {added ? '✓' : <ShoppingCart size={11} />}
                {added ? 'Added' : 'Add'}
              </motion.button>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
