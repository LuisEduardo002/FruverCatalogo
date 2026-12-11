/**
 * barrios.js — Tarifas de domicilio por barrio en Manizales (COP).
 * Para cambiar una tarifa o agregar un barrio, edita esta lista.
 */

const TARIFAS = `
11 de noviembre: 9500
20 de julio: 9500
Albania: 9000
Álamos: 9500
Alhambra: 13000
Alta Suiza: 8500
Altos de Capri: 8500
Altos de Castilla (Cámbulos): 10000
Alto del Perro: 8000
Altos de Granada: 6000
Alto Galán: 9500
Andes: 9500
Aquilino Villegas: 10000
Aranjuez: 9500
Arboleda: 8500
Arenillo: 12000
Arrayanes: 10000
Asís: 9500
Asturias: 10500
Avanzada: 9500
Alférez Real: 10000
Baja Leonora: 8500
Baja Suiza: 8500
Bajo Palermo: 8500
Bajo Persia: 9000
Bajo Prado: 10000
Bavaria: 9500
Belén: 8500
Bengala: 8000
Betania Fátima: 9000
Betania Cumbre: 8500
Bosconia: 9500
Bosque Popular: 11000
Bosques del Norte: 9000
Camelia: 8500
Camilo Torres: 9500
Camino del Medio: 11000
Campo Amor: 9000
Campohermoso: 9500
Castellana: 9500
Castilla: 9500
Centenario: 11000
Centro: 9000
Cervantes: 9500
Chachafruto: 11000
Chipre: 9500
Chipre Viejo: 9500
Colseguros: 8500
Colombia: 9500
Colón: 9500
Comuneros: 8500
Corinto: 10000
Cerro de Oro: 10000
Cristo Rey: 9500
Delicias: 9500
El Bosque: 9500
El Campín: 9500
El Caribe: 8500
El Carmen: 9000
El Paraíso: 9500
El Prado: 10000
El Sol: 8000
El Trébol: 9000
Estambul: 11000
Estrada: 9500
Estrella: 8500
El Triángulo: 8500
Eucaliptos: 9000
Fanny González: 8000
Faneón: 9500
Fátima: 9000
Fundadores: 9000
Galán: 9500
Galería - Liborio: 9500
Granjas de Estambul: 11000
Granjas y Viviendas: 9000
Guamal: 9000
Guayacanes: 8500
Holanda: 9500
Isabela: 9000
Jazmín: 9500
Juanchito (Maltería): 15000
Jesús de la Buena Esperanza: 9500
Kennedy: 9000
Linares: 9000
La Argentina: 8000
La Asunción: 8000
La Carola: 6000
La Carolita: 6000
La Cumbre: 8500
La Daniela: 6500
La Enea: 13000
La Francia: 10500
La Fuente: 10000
La Isla: 9500
La Montaña: 10500
La Playita: 10000
La Rambla: 8500
La Sultana: 8500
Las Américas: 9500
Las Colinas: 9500
Laureles: 8500
Leonora: 8500
Lleras: 8000
Los Agustinos: 9500
Los Alcázares: 10500
Los Cedros: 8000
Los Rosales: 8500
Lusitania: 13000
La Florida: 12500
Malhabar: 9500
Maizal: 9500
Marmato: 9500
Milán: 8500
Minitas: 8500
Morrogacho: 11000
Morichal: 15000
Molinos: 12000
Nevado: 9500
Niño Jesús de Praga: 10000
Niza: 8500
Ondas de Otún: 8500
Nogales: 11000
Nuevo Horizontes: 8500
Palermo: 8500
Palmar: 10000
Palogrande: 8500
Palonegro: 8000
Panamericana: 11000
Panorama: 11000
Parque Castilla: 8000
Peralonso: 8000
Persia: 9000
Piamonte: 8500
Pío XII: 9000
Porvenir: 6500
Puerta del Sol: 10000
Peñón: 11000
Quinta Hispania: 10500
Sacatín Villa Pilar: 10000
Sáenz: 8000
Sacatín: 8000
Samaria: 8000
San Antonio: 9500
San Cayetano: 8500
San Fernando: 9500
San Ignacio: 9500
San Joaquín: 9000
San Jorge: 8000
San José: 9500
San Luis: 9500
San Sebastián: 9000
Santa Helena: 8000
Santos: 9500
Santa Sofía: 11000
Sierra Morena: 9000
Sinaí: 6500
Solferino: 8000
Tachuelo: 9500
Terrazas de Campohermoso: 9500
Topacio: 10500
Uribe: 9500
Versalles: 8000
Villa Café La Carola: 6000
Villa Café Minitas: 8500
Villa Carmenza: 10000
Villa Jardín: 11000
Villa Julia: 8000
Villa Kempis: 11000
Villa Luz: 8500
Villa Nueva: 9500
Villa Pilar: 10000
Villahermosa: 6500
Viveros: 8500
Viña del Río: 6500
Villa del Río: 8000
`;

/** Lista ordenada alfabéticamente: [{ nombre, valor }] */
export const BARRIOS = TARIFAS.trim()
  .split('\n')
  .map((linea) => {
    const i = linea.lastIndexOf(':');
    return { nombre: linea.slice(0, i).trim(), valor: Number(linea.slice(i + 1)) };
  })
  .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es', { numeric: true }));

/** Opción para quien recoge en la tienda. */
export const RECOGER_EN_TIENDA = 'Recoger en la tienda';

/** Costo del domicilio según barrio y carrito. null = barrio sin elegir. */
export function costoDomicilio(barrio, items = []) {
  if (!barrio) return null;
  if (barrio === RECOGER_EN_TIENDA) return 0;
  if (items.some((item) => item.incluyeDomicilio)) return 0;
  const hit = BARRIOS.find((b) => b.nombre === barrio);
  return hit ? hit.valor : null;
}
