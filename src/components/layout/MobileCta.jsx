import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MessageCircle, Store } from 'lucide-react';
import { toast } from 'sonner';
import useCartStore from '../../store/useCartStore';

export default function MobileCta() {
  const itemCount = useCartStore((state) => state.items.length);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Solo se pide con productos en el carrito. El pedido (barrio, total y
  // evento Lead de Meta) sale desde CartSummary.
  const pedir = () => {
    if (itemCount > 0) {
      window.dispatchEvent(new Event('fruver:abrir-carrito'));
      return;
    }
    toast.info('Primero agrega un producto al carrito', { id: 'carrito-vacio' });
    if (pathname !== '/catalogo' && !pathname.startsWith('/producto/')) navigate('/catalogo');
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-green-700/20 bg-white/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-xl gap-3">
        <Link
          to="/catalogo"
          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-stone-300 bg-white py-3 text-sm font-medium text-[#111111] transition-colors hover:border-green-600"
        >
          <Store className="h-4 w-4" aria-hidden="true" /> Catálogo
        </Link>
        <button
          type="button"
          onClick={pedir}
          className="flex flex-[1.5] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-green-700 py-3 text-sm font-medium text-white transition-colors hover:bg-green-800"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" /> Pedir por WhatsApp
        </button>
      </div>
    </div>
  );
}
