/**
 * combos.js — Combos de mercado de Fruver El Granjero.
 *
 * Son productos de precio fijo (tipo 'fijo'). Su precio NO se sincroniza
 * con GridPOS: se cambia aquí. `incluye` es la lista que se muestra en la
 * página del combo y en el pedido. `incluyeDomicilio: true` hace que el
 * domicilio salga en $0 cuando el combo está en el carrito.
 */

import imgEspecial from '../IMAGENES/combos/combo-especial.jpg';
import imgPromocion from '../IMAGENES/combos/combo-promocion.jpg';
import imgAniversario from '../IMAGENES/combos/combo-aniversario.jpg';
import imgFrutas from '../IMAGENES/combos/combo-frutas.jpg';
import imgEsencial from '../IMAGENES/combos/combo-lo-esencial.jpg';
import imgSolitario from '../IMAGENES/combos/combo-solitario.jpg';

const base = { categoria: 'Combos', tipo: 'fijo', presentacion: 'combo', emoji: '🧺', destacado: true, origen: 'Caldas', esCombo: true };

export const combos = [
  {
    ...base,
    id: 201,
    nombre: 'Combo Especial',
    precioFijo: 99990,
    imagen: imgEspecial,
    incluyeDomicilio: true,
    descripcion: 'El mercado completo de frutas y verduras con cubeta de huevos AA. Domicilio incluido.',
    incluye: [
      'Tomate 3 lb', 'Zanahoria 1 kg', 'Cebolla de huevo 1 kg', 'Papa parda 4 kg', 'Papa criolla 1 lb',
      'Cebolla larga 1 lb', 'Plátano verde 2 kg', 'Plátano maduro 1 kg', 'Lechuga 1', 'Yuca 1 lb',
      'Tomate de árbol 1 lb', 'Lulo 1 lb', 'Maracuyá 1 lb', 'Guayaba dulce 1 lb', 'Mora 1 lb',
      'Limón 1 kg', 'Cubeta de huevos AA', 'Bananos 3 lb', 'Papaya 1', 'Naranja 1 kg',
      'Aguacate Hass 3 und', 'Piña 1', 'Domicilio',
    ],
  },
  {
    ...base,
    id: 202,
    nombre: 'Combo Promoción',
    precioFijo: 74900,
    imagen: imgPromocion,
    descripcion: 'Frescura, calidad y ahorro para tu hogar: el combo completo que tu familia necesita.',
    incluye: [
      'Papa 2 cuartillas', 'Tomate 3 lb', 'Plátano verde 2 kg', 'Banano 3 lb', 'Cebolla de huevo 1 kg',
      'Zanahoria 1 kg', 'Lechuga 1', 'Aguacate 1', 'Papaya 1', 'Piña 1', 'Guayaba dulce 1 kg',
      'Mora 1', 'Lulo 1', 'Naranja 3', 'Limón 1 kg', 'Ajo y pimentón', 'Cilantro', 'Plátano maduro 1 kg',
    ],
  },
  {
    ...base,
    id: 203,
    nombre: 'Combo Aniversario',
    precioFijo: 100000,
    imagen: imgAniversario,
    descripcion: 'Canasta familiar de frutas y verduras completa, con fresas y mazorca dulce.',
    incluye: [
      'Aguacate 0,5 kg', 'Banano 1,5 kg', 'Batavia 1 und', 'Cebolla huevo 1 kg', 'Cebolla larga sucia 0,5 kg',
      'Guayaba dulce 0,5 kg', 'Limón mandarino 1 kg', 'Lulo 0,5 kg', 'Maracuyá 0,5 kg', 'Mora bolsa 1 lb',
      'Naranja valencia o tangelo 3', 'Piña 1 und', 'Plátano maduro 1 kg', 'Plátano verde 1,8 kg',
      'Papa criolla 0,5 kg', 'Papa parda 3,5 kg', 'Papaya 0,8 kg', 'Tomate de árbol 0,5 kg',
      'Tomate grande 1,5 kg', 'Yuca 0,5 kg', 'Zanahoria 1 kg', 'Bandeja de fresas 1',
      'Pera criolla 2 und', 'Mandarina 0,5 kg', 'Bandeja de mazorca dulce 1',
    ],
  },
  {
    ...base,
    id: 204,
    nombre: 'Combo Frutas',
    precioFijo: 49900,
    imagen: imgFrutas,
    descripcion: 'Solo frutas: papaya, piña, bandejas de manzana, fresa y uva, mangos y más.',
    incluye: [
      'Papaya 1', 'Piña 1', 'Banano 1 gaja (banano bocadillo)', 'Bandeja de manzana', 'Bandeja de fresa',
      'Bandeja de uvas', 'Mangos 2', 'Coca de uchuva', 'Bocadillo gaja 1 (banano bocadillo)',
      'Pera criolla 2', 'Granadilla 2',
    ],
  },
  {
    ...base,
    id: 205,
    nombre: 'Combo Lo Esencial',
    precioFijo: 49900,
    imagen: imgEsencial,
    descripcion: 'Lo básico de la cocina: papa, tomate, cebolla, plátano, yuca y aguacate.',
    incluye: [
      'Papa parda 3 kg', 'Papa criolla 1 lb', 'Tomate 3 lb', 'Cebolla de huevo 1 kg', 'Zanahoria 1 kg',
      'Plátano verde 2 kg', 'Plátano maduro 1 kg', 'Yuca 750 g', 'Cebolla larga 1 lb', 'Lechuga 1',
      'Limón 1 kg', 'Aguacate Hass 3 und',
    ],
  },
  {
    ...base,
    id: 206,
    nombre: 'Combo Solitario',
    precioFijo: 35000,
    imagen: imgSolitario,
    descripcion: 'Ideal para personas que viven solas: todo lo que necesitas en un solo combo.',
    incluye: [
      'Aguacate Hass 0,5 kg', 'Banano 0,5 kg', 'Cebolla huevo 0,3 kg', 'Cebolla larga sucia 0,2 kg',
      'Guayaba dulce 0,2 kg', 'Limón Tahití 0,3 kg', 'Lulo 0,2 kg', 'Naranja valencia 0,3 kg',
      'Plátano maduro 0,4 kg', 'Plátano verde 0,6 kg', 'Papa criolla 0,2 kg', 'Papa parda 1,2 kg',
      'Tomate de árbol 0,2 kg', 'Tomate grande 0,5 kg', 'Yuca 0,2 kg', 'Zanahoria 0,3 kg', 'Huevos 0,5',
    ],
  },
];
