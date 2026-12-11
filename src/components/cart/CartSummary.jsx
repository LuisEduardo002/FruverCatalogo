import { useState } from 'react';
import Button from '../common/Button';
import Price from '../common/Price';
import { MessageCircle } from 'lucide-react';
import { toast } from 'sonner';
import { openWhatsApp } from '../../utils/whatsapp';
import { formatearPesoTotal } from '../../utils/peso';
import { formatPrice } from '../../utils/formatPrice';
import { BARRIOS, RECOGER_EN_TIENDA, costoDomicilio } from '../../data/barrios';

const STORAGE_KEY = 'fruver-barrio';

export default function CartSummary({ items, total }) {
  const [barrio, setBarrio] = useState(() => {
    try { return localStorage.getItem(STORAGE_KEY) || ''; } catch { return ''; }
  });
  const pesoTotal = items.reduce((acc, item) => acc + Number(item.gramos || 0), 0);
  const domicilio = costoDomicilio(barrio, items);
  const comboConDomicilio = items.some((item) => item.incluyeDomicilio);
  const totalConDomicilio = total + (domicilio || 0);

  const elegirBarrio = (value) => {
    setBarrio(value);
    try { localStorage.setItem(STORAGE_KEY, value); } catch { /* sin almacenamiento */ }
  };

  const pedir = () => {
    if (!barrio) {
      toast.error('Elige tu barrio para calcular el domicilio');
      document.getElementById('barrio-domicilio')?.focus();
      return;
    }
    openWhatsApp(items, total, { barrio, domicilio: domicilio || 0 });
  };

  return (
    <section className="border-t border-stone-200 pt-5">
      <label htmlFor="barrio-domicilio" className="block text-sm font-medium text-slate-700">Barrio para el domicilio</label>
      <select
        id="barrio-domicilio"
        value={barrio}
        onChange={(e) => elegirBarrio(e.target.value)}
        className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-600/30"
      >
        <option value="">Elige tu barrio…</option>
        <option value={RECOGER_EN_TIENDA}>{RECOGER_EN_TIENDA} (sin domicilio)</option>
        {BARRIOS.map((b) => (
          <option key={b.nombre} value={b.nombre}>{b.nombre} — {formatPrice(b.valor)}</option>
        ))}
      </select>

      <div className="mt-4 flex items-center justify-between text-sm text-slate-600"><span>Peso total aprox.</span><span className="font-medium text-slate-800">{formatearPesoTotal(pesoTotal)}</span></div>
      <div className="mt-2 flex items-center justify-between text-sm text-slate-600"><span>Subtotal</span><Price value={total} size="sm" /></div>
      <div className="mt-2 flex items-center justify-between text-sm text-slate-600">
        <span>Domicilio{comboConDomicilio && barrio && barrio !== RECOGER_EN_TIENDA ? ' (incluido en el combo)' : ''}</span>
        {domicilio == null ? <span className="text-xs text-slate-500">Elige tu barrio</span> : <Price value={domicilio} size="sm" />}
      </div>
      <div className="mt-3 flex items-center justify-between"><span className="font-serif text-xl text-[#111111]">Total</span><Price value={totalConDomicilio} size="lg" /></div>
      <Button fullWidth className="mt-5 gap-2 !bg-green-700 hover:!bg-green-800" onClick={pedir}>
        <MessageCircle className="h-4 w-4" /> Pedir por WhatsApp
      </Button>
      <p className="mt-2 text-center text-xs text-slate-500">Se abre WhatsApp con tu mercado listo para enviar.</p>
    </section>
  );
}
