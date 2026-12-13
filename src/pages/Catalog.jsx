import React, { useEffect, useRef, useState } from 'react';
import { useLoaderData, useNavigationType, useSearchParams } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X } from 'lucide-react';

import Container from '../components/layout/Container';
import SectionTitle from '../components/common/SectionTitle';
import SearchBar from '../components/common/SearchBar';
import FilterSidebar from '../components/common/FilterSidebar';
import SortSelect from '../components/common/SortSelect';
import ActiveFilters from '../components/common/ActiveFilters';
import ProductGrid from '../components/product/ProductGrid';
import CombosDestacados from '../components/product/CombosDestacados';
import Button from '../components/common/Button';

import { useProducts } from '../hooks/useProducts';
import useSEO from '../hooks/useSEO';
import Faq from '../components/common/Faq';
import { faqItems } from '../data/faq';
import { SITE_URL } from '../config/site';
import slugify from '../utils/slug';
import { esPeso, precioBase } from '../utils/peso';

function injectCatalogSchema(products) {
  if (!products || products.length === 0) return;

  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": products.map((product, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Product",
        "name": esPeso(product) ? `${product.nombre} por peso - Fruver El Granjero` : `${product.nombre} (${product.presentacion}) - Fruver El Granjero`,
        "category": product.categoria,
        "url": `${SITE_URL}/producto/${slugify(product.nombre)}`,
        "offers": {
          "@type": "Offer",
          "priceCurrency": "COP",
          "price": precioBase(product).toString(),
          "availability": "https://schema.org/InStock"
        }
      }
    }))
  };

  const existing = document.getElementById('catalog-schema');
  if (existing) existing.remove();

  const script = document.createElement('script');
  script.id = 'catalog-schema';
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(schema);
  document.head.appendChild(script);
}

const CATALOG_STATE_KEY = 'fruver-catalog-state';

export default function Catalog() {
  useSEO({
    title: 'Catálogo del Fruver — Frutas y Verduras en Manizales',
    description:
      'Arma tu mercado en Fruver El Granjero: frutas, verduras, lácteos y despensa. Por peso con precio proporcional al kilo, o por unidad, bandeja y litro. Pide por WhatsApp.',
    canonical: '/catalogo',
  });
  const [searchParams, setSearchParams] = useSearchParams();
  const navigationType = useNavigationType();
  const catalogData = useLoaderData();

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  const {
    products,
    totalCount,
    visibleCount,
    hasMore,
    loadMore,
    categories,
    loading,
    searchTerm,
    selectedCategory,
    sortBy,
    setSearchTerm,
    setSelectedCategory,
    setSortBy,
    resetFilters,
  } = useProducts({}, catalogData);

  useEffect(() => {
    if (products && products.length > 0) {
      injectCatalogSchema(products.slice(0, 30));
    } else {
      const catalogSchema = document.getElementById('catalog-schema');
      if (catalogSchema) catalogSchema.remove();
    }
  }, [products]);

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const restoredScrollRef = useRef(false);

  // ?q= desde el Navbar
  useEffect(() => {
    const querySearch = searchParams.get('q') || '';
    if (querySearch !== searchTerm) {
      setSearchTerm(querySearch);
    }
  }, [searchParams]);

  // ?categoria=Frutas desde el Home
  useEffect(() => {
    const cat = searchParams.get('categoria');
    if (cat && cat !== selectedCategory) {
      setSelectedCategory(cat);
    }
  }, [searchParams]);

  const handleClearSearch = () => {
    setSearchTerm('');
    if (searchParams.has('q')) {
      searchParams.delete('q');
      setSearchParams(searchParams);
    }
  };

  useEffect(() => {
    if (loading || products.length === 0) return;
    try {
      const existing = JSON.parse(sessionStorage.getItem(CATALOG_STATE_KEY)) || {};
      sessionStorage.setItem(
        CATALOG_STATE_KEY,
        JSON.stringify({ ...existing, searchTerm, selectedCategory, sortBy, visibleCount })
      );
    } catch { }
  }, [searchTerm, selectedCategory, sortBy, visibleCount, loading, products.length]);

  const handleProductNavigation = (productId) => {
    try {
      const currentState = JSON.parse(sessionStorage.getItem(CATALOG_STATE_KEY)) || {};
      sessionStorage.setItem(
        CATALOG_STATE_KEY,
        JSON.stringify({ ...currentState, lastProductId: productId, lastScrollY: window.scrollY })
      );
    } catch { }
  };

  useEffect(() => {
    if (loading || products.length === 0 || restoredScrollRef.current) return;
    let savedState = null;
    try {
      savedState = JSON.parse(sessionStorage.getItem(CATALOG_STATE_KEY));
    } catch { }
    if (!savedState || navigationType !== 'POP') {
      if (navigationType !== 'POP') window.scrollTo(0, 0);
      restoredScrollRef.current = true;
      return;
    }
    const targetId = savedState.lastProductId;
    const savedY = savedState.lastScrollY;
    let attempts = 0;
    const maxAttempts = 30;
    const interval = setInterval(() => {
      attempts++;
      const targetElement = targetId ? document.querySelector(`[data-product-id="${targetId}"]`) : null;
      if (targetElement && targetElement.getBoundingClientRect().top !== 0) {
        targetElement.scrollIntoView({ block: 'center', behavior: 'instant' });
        restoredScrollRef.current = true;
        clearInterval(interval);
      } else if (savedY && document.documentElement.scrollHeight > savedY) {
        window.scrollTo(0, savedY);
        restoredScrollRef.current = true;
        clearInterval(interval);
      } else if (attempts >= maxAttempts) {
        clearInterval(interval);
      }
    }, 50);
    return () => clearInterval(interval);
  }, [loading, products.length, navigationType]);

  const activeFilters = [
    searchTerm && { id: 'search', label: `Búsqueda: ${searchTerm}`, onRemove: handleClearSearch },
    selectedCategory && { id: 'category', label: `Categoría: ${selectedCategory}`, onRemove: () => setSelectedCategory('') },
  ].filter(Boolean);

  // Sin filtros, los combos van destacados arriba y no se repiten en la lista.
  const mostrarCombos = !searchTerm && !selectedCategory;
  const productosLista = mostrarCombos ? products.filter((p) => !p.esCombo) : products;

  const observerTarget = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting && hasMore) loadMore(); },
      { rootMargin: '100px' }
    );
    if (observerTarget.current) observer.observe(observerTarget.current);
    return () => { if (observerTarget.current) observer.unobserve(observerTarget.current); };
  }, [loadMore, hasMore]);

  return (
    <main className="flex-grow bg-slate-50/50 py-10">
      <Container>
        <SectionTitle
          as="h1"
          title="Catálogo del Fruver"
          subtitle="Elige por peso en gramos, o por unidad, bandeja y litro, y confirma por WhatsApp."
        />

        {mostrarCombos && <CombosDestacados onProductNavigate={handleProductNavigation} />}

        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
          <div className="w-full md:w-96">
            <SearchBar value={searchTerm} onChange={setSearchTerm} onClear={handleClearSearch} placeholder="Buscar tomate, manzana, papa..." />
          </div>

          <div className="flex items-center justify-between w-full md:w-auto gap-4">
            <Button variant="outline" size="sm" onClick={() => setMobileFiltersOpen(true)} className="md:hidden flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4" /> Filtros
            </Button>

            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-500 hidden sm:inline">
                Mostrando <strong className="text-slate-900">{visibleCount}</strong> de <strong className="text-slate-900">{totalCount}</strong> productos
              </span>
              <SortSelect value={sortBy} onChange={setSortBy} />
            </div>
          </div>
        </div>

        <AnimatePresence>
          {activeFilters.length > 0 && <ActiveFilters filters={activeFilters} onClearAll={resetFilters} />}
        </AnimatePresence>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
          <div className="hidden md:block col-span-1 sticky top-28">
            <FilterSidebar
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              onResetFilters={resetFilters}
            />
          </div>

          {mobileFiltersOpen && (
            <div className="fixed inset-0 z-50 flex md:hidden bg-slate-900/50 backdrop-blur-xs">
              <div className="w-4/5 max-w-xs bg-white h-full p-6 overflow-y-auto shadow-2xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                    <h2 className="font-serif text-xl font-bold text-slate-900">Filtros</h2>
                    <button onClick={() => setMobileFiltersOpen(false)} className="p-2 text-slate-400 hover:text-slate-700">
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  <FilterSidebar
                    categories={categories}
                    selectedCategory={selectedCategory}
                    onSelectCategory={(c) => { setSelectedCategory(c); setMobileFiltersOpen(false); }}
                    onResetFilters={() => { resetFilters(); setMobileFiltersOpen(false); }}
                  />
                </div>
              </div>
            </div>
          )}

          <div className="col-span-1 md:col-span-3">
            {loading ? (
              <div className="py-20 text-center text-slate-400">Cargando catálogo...</div>
            ) : (
              <>
                <ProductGrid products={productosLista} onProductNavigate={handleProductNavigation} isRestoring={navigationType === 'POP'} />
                {hasMore && (
                  <div ref={observerTarget} className="mt-10 flex h-16 w-full items-center justify-center" aria-hidden="true">
                    <span className="animate-pulse text-sm text-slate-400">Cargando más productos frescos...</span>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        <Faq title="Preguntas sobre tu mercado" items={faqItems} />
      </Container>
    </main>
  );
}
