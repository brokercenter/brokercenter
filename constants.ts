
import { Lead, Commune } from './types';

// Helper to generate a Google News search URL for better UX
const createNewsUrl = (query: string, source: string) => 
  `https://www.google.com/search?q=${encodeURIComponent(query + ' ' + source)}&tbm=nws`;

export const MOCK_COMMUNES: Commune[] = [
  {
    id: '1',
    name: 'Las Condes',
    region: 'Zona Oriente',
    avgPrice: 95,
    growth: 4.5,
    occupancy: 98,
    // Real image of Santiago's financial district ("Sanhattan")
    imageUrl: 'https://images.unsplash.com/photo-1599833975730-1b77742dc383?q=80&w=1920&auto=format&fit=crop', 
    description: 'Alta demanda corporativa y residencial premium.',
    longDescription: 'Las Condes se consolida como el distrito financiero más robusto de la capital, atrayendo una demanda constante de ejecutivos de alto nivel y expatriados. La próxima inauguración de la Línea 7 del Metro impulsará aún más la conectividad en sectores clave como Estoril y Kennedy, proyectando un aumento sostenido en el valor del m².',
    marketHighlights: [
      'Nueva Línea 7 del Metro aumentará plusvalía en ejes Kennedy/Estoril.',
      'Tasa de vacancia en oficinas clase A en mínimos históricos.',
      'Alta demanda de arriendo temporal para ejecutivos (Airbnb friendly).'
    ],
    news: [
      { 
        title: 'Línea 7 del Metro detonará inversión en eje Kennedy', 
        source: 'Diario Financiero', 
        date: 'Hace 2 días', 
        url: createNewsUrl('Línea 7 Metro inversión Kennedy', 'Diario Financiero') 
      },
      { 
        title: 'Las Condes lidera ranking de calidad de vida 2024', 
        source: 'Emol', 
        date: 'Hace 1 semana', 
        url: createNewsUrl('Las Condes ranking calidad de vida 2024', 'Emol') 
      }
    ],
    googleMapsUrl: 'https://www.google.com/maps/place/Las+Condes,+Santiago',
    scores: { rentability: 65, appreciation: 80, connectivity: 90, services: 95, safety: 90 }
  },
  {
    id: '2',
    name: 'Vitacura',
    region: 'Zona Oriente',
    avgPrice: 105,
    growth: 5.2,
    occupancy: 99,
    // Image representing Vitacura (Bicentenario Park vibes)
    imageUrl: 'https://images.unsplash.com/photo-1522033626244-1b4e5fd32832?q=80&w=1920&auto=format&fit=crop',
    description: 'Exclusividad y grandes áreas verdes consolidadas.',
    longDescription: 'Vitacura mantiene su estatus como la comuna con mayor calidad de vida de Santiago. La restricción en la altura de edificación y la escasez de paños disponibles aseguran que la oferta se mantenga limitada frente a una demanda creciente.',
    marketHighlights: [
      'Escasez de suelo asegura plusvalía a largo plazo.',
      'Mejor índice de áreas verdes por habitante.',
      'Consolidación del polo gastronómico de Alonso de Córdova.'
    ],
    news: [
      { 
        title: 'Vitacura aprueba nuevo plan regulador para zonas bajas', 
        source: 'La Tercera', 
        date: 'Hace 3 días', 
        url: createNewsUrl('Vitacura nuevo plan regulador', 'La Tercera')
      },
      { 
        title: 'Precio del suelo en Vitacura alcanza máximo histórico', 
        source: 'Portal Inmobiliario', 
        date: 'Hace 2 semanas', 
        url: createNewsUrl('Precio suelo Vitacura máximo histórico', 'Portal Inmobiliario')
      }
    ],
    googleMapsUrl: 'https://www.google.com/maps/place/Vitacura,+Santiago',
    scores: { rentability: 60, appreciation: 95, connectivity: 75, services: 90, safety: 95 }
  },
  {
    id: '3',
    name: 'Lo Barnechea',
    region: 'Zona Oriente',
    avgPrice: 92,
    growth: 6.1,
    occupancy: 95,
    // Image representing residential exclusivity / mountains
    imageUrl: 'https://images.unsplash.com/photo-1589133860505-04537ae556be?q=80&w=1920&auto=format&fit=crop',
    description: 'Expansión urbana y calidad de vida familiar.',
    longDescription: 'Lo Barnechea lidera el crecimiento del sector oriente con nuevos desarrollos mixtos en La Dehesa. La comuna ofrece un entorno seguro y familiar con los mejores colegios del país.',
    marketHighlights: [
      'Desarrollo de nuevos strip centers y servicios de lujo.',
      'Mejoras viales en acceso a La Dehesa disminuyen tiempos de traslado.',
      'Alta demanda de casas y departamentos grandes (4D+).'
    ],
    news: [
      { 
        title: 'Nuevo acceso a La Dehesa reducirá congestión en 40%', 
        source: 'MOP Noticias', 
        date: 'Hace 5 días', 
        url: createNewsUrl('Nuevo acceso La Dehesa MOP', 'Noticias')
      }
    ],
    googleMapsUrl: 'https://www.google.com/maps/place/Lo+Barnechea,+Santiago',
    scores: { rentability: 70, appreciation: 85, connectivity: 60, services: 85, safety: 92 }
  },
  {
    id: '4',
    name: 'Providencia',
    region: 'Zona Oriente',
    avgPrice: 88,
    growth: 3.8,
    occupancy: 97,
    // Image representing Providencia (Costanera/Urban)
    imageUrl: 'https://images.unsplash.com/photo-1543389028-220d91295286?q=80&w=1920&auto=format&fit=crop',
    description: 'Conectividad total, patrimonio y vida urbana.',
    longDescription: 'Providencia es el equilibrio perfecto entre vida de barrio y conectividad. Es la comuna más caminable de Santiago y cuenta con una demanda de arriendo "evergreen".',
    marketHighlights: [
      'Renovación del eje Alameda-Providencia.',
      'Alta rentabilidad en arriendos de corta estadía.',
      'Barrios patrimoniales con protección aseguran carácter único.'
    ],
    news: [
      { 
        title: 'Remodelación Plaza Italia: El impacto en Providencia', 
        source: 'Arquitectura CL', 
        date: 'Hace 1 semana', 
        url: createNewsUrl('Remodelación Plaza Italia impacto Providencia', 'Plataforma Arquitectura')
      }
    ],
    googleMapsUrl: 'https://www.google.com/maps/place/Providencia,+Santiago',
    scores: { rentability: 85, appreciation: 70, connectivity: 100, services: 95, safety: 80 }
  },
  {
    id: '5',
    name: 'Ñuñoa',
    region: 'Zona Centro-Oriente',
    avgPrice: 78,
    growth: 5.5,
    occupancy: 96,
    // Image representing Ñuñoa (Plaza/Residential)
    imageUrl: 'https://images.unsplash.com/photo-1628193856333-6627d3b23610?q=80&w=1920&auto=format&fit=crop',
    description: 'Vida de barrio con alta proyección universitaria.',
    longDescription: 'Ñuñoa se ha transformado en el nuevo polo de atracción para profesionales jóvenes. La llegada de nuevas líneas de metro ha detonado un boom inmobiliario controlado.',
    marketHighlights: [
      'Apertura Mall Vivo Santiago Etapa 2.',
      'Consolidación del eje Irarrazaval como centro comercial.',
      'Excelente conectividad con líneas 3 y 6 del Metro.'
    ],
    news: [
      { 
        title: 'Ñuñoa se consolida como la comuna favorita de los Millennials', 
        source: 'Pulso', 
        date: 'Hace 4 días', 
        url: createNewsUrl('Ñuñoa comuna favorita millennials', 'Pulso')
      }
    ],
    googleMapsUrl: 'https://www.google.com/maps/place/Ñuñoa,+Santiago',
    scores: { rentability: 80, appreciation: 75, connectivity: 90, services: 85, safety: 75 }
  },
  {
    id: '6',
    name: 'Santiago Centro',
    region: 'Zona Centro',
    avgPrice: 55,
    growth: 2.5,
    occupancy: 92,
    // Image of Santiago Downtown Historic
    imageUrl: 'https://images.unsplash.com/photo-1533658296765-17188b43f4d0?q=80&w=1920&auto=format&fit=crop',
    description: 'El corazón financiero y gubernamental del país.',
    longDescription: 'A pesar de la volatilidad, Santiago Centro ofrece las rentabilidades por arriendo más altas de la capital (Cap Rate). La recuperación de espacios públicos reactiva la demanda.',
    marketHighlights: [
      'Plan de recuperación de espacios públicos en eje Alameda.',
      'Altisimo Cap Rate para unidades tipo estudio y 1D.',
      'Demanda constante por cercanía a ministerios y universidades.'
    ],
    news: [
      { 
        title: 'Plan "Recuperemos el Centro" muestra primeros avances', 
        source: 'Gobierno Regional', 
        date: 'Hace 1 semana', 
        url: createNewsUrl('Plan Recuperemos el Centro Santiago', 'Gobierno')
      }
    ],
    googleMapsUrl: 'https://www.google.com/maps/place/Santiago,+Región+Metropolitana',
    scores: { rentability: 95, appreciation: 40, connectivity: 95, services: 90, safety: 40 }
  },
  {
    id: '7',
    name: 'Macul',
    region: 'Zona Sur-Oriente',
    avgPrice: 62,
    growth: 7.2,
    occupancy: 94,
    // Abstract urban growth for Macul
    imageUrl: 'https://images.unsplash.com/photo-1470075801209-17f9ec0cade6?q=80&w=1920&auto=format&fit=crop',
    description: 'Sector emergente con excelente relación precio-calidad.',
    longDescription: 'Macul es la comuna "revelación", absorbiendo la demanda que ya no puede pagar Ñuñoa. Con grandes paños industriales reconvirtiéndose a residencial, ofrece un potencial de plusvalía superior.',
    marketHighlights: [
      'Reconversión de zonas industriales a barrios residenciales modernos.',
      'Precios de entrada aún competitivos con alto upside.',
      'Cercanía a Campus San Joaquín UC.'
    ],
    news: [
      { 
        title: 'Macul: La nueva frontera inmobiliaria del sector oriente', 
        source: 'Diario Inmobiliario', 
        date: 'Hace 3 días', 
        url: createNewsUrl('Macul frontera inmobiliaria', 'Diario Inmobiliario')
      }
    ],
    googleMapsUrl: 'https://www.google.com/maps/place/Macul,+Santiago',
    scores: { rentability: 85, appreciation: 90, connectivity: 70, services: 65, safety: 60 }
  },
  {
    id: '8',
    name: 'La Florida',
    region: 'Zona Sur-Oriente',
    avgPrice: 58,
    growth: 4.8,
    occupancy: 95,
    // Urban high density
    imageUrl: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=1920&auto=format&fit=crop',
    description: 'Alta densidad y servicios con metro a la puerta.',
    longDescription: 'La Florida es una ciudad dentro de la ciudad. Su equipamiento comercial y de salud es inigualable. Los proyectos cerca de los ejes Vicuña Mackenna y La Florida aseguran vacancia cero.',
    marketHighlights: [
      'Ampliación de servicios clínicos y hospitalarios.',
      'Conectividad directa vía Metro L4 y futura L8.',
      'Alta demanda de arriendo familiar.'
    ],
    news: [
      { 
        title: 'Futura Línea 8: Las zonas de La Florida que más subirán', 
        source: 'Metro SA', 
        date: 'Hace 1 mes', 
        url: createNewsUrl('Linea 8 Metro La Florida plusvalia', 'Metro')
      }
    ],
    googleMapsUrl: 'https://www.google.com/maps/place/La+Florida,+Santiago',
    scores: { rentability: 88, appreciation: 75, connectivity: 85, services: 90, safety: 55 }
  },
  {
    id: '9',
    name: 'San Miguel',
    region: 'Zona Sur',
    avgPrice: 52,
    growth: 5.9,
    occupancy: 96,
    // Modern vertical buildings
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1920&auto=format&fit=crop',
    description: 'Renovación urbana vertical consolidada.',
    longDescription: 'San Miguel ha logrado una renovación urbana exitosa, transformando antiguos barrios en zonas verticales modernas con parques interiores.',
    marketHighlights: [
      'Plan regulador estabilizado.',
      'Parque El Llano como pulmón verde central.',
      'Excelente conectividad con Autopista Central y Gran Avenida.'
    ],
    news: [
      { 
        title: 'San Miguel atrae a inversionistas por precios competitivos', 
        source: 'Economía Real', 
        date: 'Hace 2 semanas', 
        url: createNewsUrl('San Miguel inversionistas precios', 'Inmobiliario')
      }
    ],
    googleMapsUrl: 'https://www.google.com/maps/place/San+Miguel,+Santiago',
    scores: { rentability: 82, appreciation: 70, connectivity: 80, services: 80, safety: 65 }
  },
  {
    id: '10',
    name: 'Independencia',
    region: 'Zona Norte',
    avgPrice: 48,
    growth: 6.5,
    occupancy: 93,
    // Historic/Classic architecture
    imageUrl: 'https://images.unsplash.com/photo-1596280629532-3f8c5b61705e?q=80&w=1920&auto=format&fit=crop',
    description: 'Conectividad histórica y cercanía al centro.',
    longDescription: 'Independencia se beneficia de la expansión de la Línea 3 del Metro. Su cercanía al centro y al sector hospitalario genera una demanda constante.',
    marketHighlights: [
      'Demanda cautiva del sector salud (Hospitales J.J. Aguirre, San José).',
      'Inversión pública en mejoramiento de aceras e iluminación.',
      'Línea 3 del Metro revalorizó toda la zona.'
    ],
    news: [],
    googleMapsUrl: 'https://www.google.com/maps/place/Independencia,+Santiago',
    scores: { rentability: 90, appreciation: 85, connectivity: 85, services: 70, safety: 50 }
  },
  {
    id: '11',
    name: 'Conchalí',
    region: 'Zona Norte',
    avgPrice: 42,
    growth: 8.1,
    occupancy: 91,
    // Industrial to Residential transition
    imageUrl: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b91d?q=80&w=1920&auto=format&fit=crop',
    description: 'La nueva frontera de inversión con Metro L3.',
    longDescription: 'Conchalí presenta hoy las tasas de crecimiento de plusvalía más agresivas gracias a la llegada del Metro. Es una zona de "entrada" con tickets bajos.',
    marketHighlights: [
      'Ticket de entrada bajo (desde 2.000 UF).',
      'Plusvalía acelerada por efecto Metro L3.',
      'Renovación de ejes comerciales principales.'
    ],
    news: [],
    googleMapsUrl: 'https://www.google.com/maps/place/Conchalí,+Santiago',
    scores: { rentability: 85, appreciation: 95, connectivity: 80, services: 60, safety: 45 }
  },
  {
    id: '12', 
    name: 'La Cisterna',
    region: 'Zona Sur',
    avgPrice: 45,
    growth: 6.8,
    occupancy: 94,
    // Highway/Connectivity
    imageUrl: 'https://images.unsplash.com/photo-1573108724029-4c46571d6490?q=80&w=1920&auto=format&fit=crop',
    description: 'Eje Gran Avenida, conectividad y servicios.',
    longDescription: 'La Cisterna es el nodo conector del sector sur (Intermodal). La alta conectividad asegura flujos constantes de arrendatarios.',
    marketHighlights: [
      'Nodo intermodal asegura conectividad total.',
      'Desarrollo de edificios con subsidio automático DS19 cercano.',
      'Alta velocidad de arriendo.'
    ],
    news: [],
    googleMapsUrl: 'https://www.google.com/maps/place/La+Cisterna,+Santiago',
    scores: { rentability: 88, appreciation: 80, connectivity: 90, services: 75, safety: 50 }
  }
];

export const MOCK_LEADS: Lead[] = [
  { id: 'l1', name: 'Roberto Fonseca', email: 'r.fonseca@client.com', budget: 5000, stage: 'new', priority: 'high', lastContact: '2h ago' },
  { id: 'l2', name: 'Ana María Silva', email: 'a.silva@tech.co', budget: 3500, stage: 'contacted', priority: 'medium', lastContact: '1d ago' },
  { id: 'l3', name: 'Carlos Mendez', email: 'carlos.m@inv.com', budget: 8000, stage: 'negotiation', priority: 'high', lastContact: '4h ago' },
  { id: 'l4', name: 'Lucia Bertoni', email: 'lucia.b@art.com', budget: 2800, stage: 'closed', priority: 'low', lastContact: '1w ago' },
  { id: 'l5', name: 'Grupo Inversionista Sur', email: 'contacto@gruposur.cl', budget: 15000, stage: 'contacted', priority: 'high', lastContact: '30m ago' },
];

export const CURRENCY_SYMBOL = "UF";
