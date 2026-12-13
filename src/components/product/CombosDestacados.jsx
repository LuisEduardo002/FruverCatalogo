import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';
import { combos } from '../../data/combos';
import useCartStore from '../../store/useCartStore';
import { getProductUrl } from '../../services/productService';
import Button from '../common/Button';
import Price from '../common/Price';

/** Combos arriba del catálogo: fila deslizable en celular, cuadrícula en computador. */
export default function CombosDestacados({ onProductNavigate }) {
  const addToCart = useCartStore((state) => state.addToCart);

  const agregar = (combo) => {
    addToCart(combo, 1);
    toast.success(`${combo.nombre} agregado al mercado`);
  };

  return (
    <section aria-labelledby="combos-destacados" className="mb-10">
      <h2 id="combos-destacados" className="font-serif text-2xl font-bold text-[#111111]">Combos listos para pedir</h2>
      <p className="mt-1 text-sm text-slate-600">Tu mercado completo en un solo toque.</p>

      <ul className="-mx-4 mt-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-3 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 lg:grid-cols-6 lg:gap-4">
        {combos.map((combo) => (
          <li
            key={combo.id}
            data-product-id={combo.id}
            className="flex w-44 flex-shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-green-200 bg-white shadow-sm md:w-auto"
          >
            <Link
              to={getProductUrl(combo)}
              state={{ fromCatalog: true }}
              onClick={() => onProductNavigate?.(combo.id)}
              aria-label={`Ver qué trae el ${combo.nombre}`}
              className="block flex-1"
            >
              <img
                src={combo.imagen}
                alt={combo.nombre}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full bg-green-50 object-cover object-top"
              />
              <div className="px-3 pt-3">
                <h3 className="font-serif text-base font-bold leading-tight text-[#111111]">{combo.nombre}</h3>
                <Price value={combo.precioFijo} size="md" className="mt-1 block" />
                <span className="mt-1 block text-xs text-green-700 underline underline-offset-2">Ver qué trae</span>
              </div>
            </Link>
            <div className="p-3">
              <Button
                variant="primary"
                size="sm"
                fullWidth
                onClick={() => agregar(combo)}
                aria-label={`Agregar ${combo.nombre}`}
                className="flex items-center justify-center gap-2 !bg-green-700 hover:!bg-green-800"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" /> Agregar
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
