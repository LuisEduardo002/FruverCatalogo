import { Link } from 'react-router-dom';
import { MessageCircle, Store } from 'lucide-react';
import { buildWhatsAppLink } from '../../utils/whatsapp';
import { trackMetaEvent } from '../../utils/metaPixel';

// Pedido directo por chat: también cuenta como cliente potencial en Meta.
function registrarPedidoDirecto() {
  trackMetaEvent('Contact');
  trackMetaEvent('Lead', { content_name: 'Pedido directo por WhatsApp' });
}

export default function MobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-green-700/20 bg-white/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-xl gap-3">
        <Link
          to="/catalogo"
          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-stone-300 bg-white py-3 text-sm font-medium text-[#111111] transition-colors hover:border-green-600"
        >
          <Store className="h-4 w-4" aria-hidden="true" /> Catálogo
        </Link>
        <a
          href={buildWhatsAppLink('Hola Fruver El Granjero, quiero hacer un pedido')}
          target="_blank"
          rel="noopener noreferrer"
          onClick={registrarPedidoDirecto}
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-green-700 py-3 text-sm font-medium text-white transition-colors hover:bg-green-800"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" /> Pedir por WhatsApp
        </a>
      </div>
    </div>
  );
}
