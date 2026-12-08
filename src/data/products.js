// Product page spec tables. Edit here.
//
// IMPORTANT: every figure below is INVENTED sample data.
// SPECS_ARE_SAMPLES in home.js controls the "sample" label on these tables too.

// Words used in the tables, in the order: pt, en, es, fr.
const words = {
  title: ['Características técnicas', 'Technical specifications', 'Características técnicas', 'Caractéristiques techniques'],
  model: ['Modelo', 'Model', 'Modelo', 'Modèle'],
  roller: ['Rolos', 'Roller conveyor', 'Rodillos', 'À rouleaux'],
  belt: ['Esteira', 'Tumble belt', 'Banda', 'À tapis'],
  hanger: ['Gancheira', 'Hanger', 'Gancho', 'À crochet'],
  wheels: ['Turbinas', 'Wheels', 'Turbinas', 'Turbines'],
  power: ['Potência', 'Power', 'Potencia', 'Puissance'],
  capacity: ['Capacidade útil', 'Working capacity', 'Capacidad útil', 'Capacité utile'],
  compact: ['Compacta', 'Compact', 'Compacta', 'Compacte'],
  standard: ['Standard', 'Standard', 'Estándar', 'Standard'],
  large: ['Grande', 'Large', 'Grande', 'Grande'],
  size: ['Dimensões interiores', 'Internal dimensions', 'Dimensiones interiores', 'Dimensions intérieures'],
  air: ['Caudal de aspiração', 'Extraction airflow', 'Caudal de aspiración', 'Débit d’aspiration'],
  recovery: ['Recuperação de abrasivo', 'Abrasive recovery', 'Recuperación de abrasivo', 'Récupération d’abrasif'],
  manual: ['Manual', 'Manual', 'Manual', 'Manuelle'],
  mechanical: ['Mecânica', 'Mechanical', 'Mecánica', 'Mécanique'],
  diameter: ['Diâmetro', 'Diameter', 'Diámetro', 'Diamètre'],
  speed: ['Rotação', 'Rotation speed', 'Velocidad de giro', 'Vitesse de rotation'],
  flow: ['Caudal de granalha', 'Abrasive throughput', 'Caudal de granalla', 'Débit de grenaille'],
  abrasive: ['Abrasivo', 'Abrasive', 'Abrasivo', 'Abrasif'],
  grain: ['Granulometria', 'Grain size', 'Granulometría', 'Granulométrie'],
  hardness: ['Dureza', 'Hardness', 'Dureza', 'Dureté'],
  oxide: ['Óxido de alumínio', 'Aluminium oxide', 'Óxido de aluminio', 'Oxyde d’aluminium'],
  glass: ['Microesferas de vidro', 'Glass beads', 'Microesferas de vidrio', 'Microsphères de verre'],
  steel: ['Granalha de aço', 'Steel shot', 'Granalla de acero', 'Grenaille d’acier'],
  wire: ['Arame cortado', 'Cut wire', 'Alambre cortado', 'Fil coupé'],
};

// A cell is either a key of `words` or a figure shown as written.
const tables = {
  'products/sablageturbines/': {
    head: ['model', 'wheels', 'power', 'capacity'],
    rows: [
      ['roller', '4–8', '60–120 kW', '1500 × 500 mm'],
      ['belt', '1–2', '11–30 kW', '600 kg'],
      ['hanger', '2–4', '22–60 kW', 'Ø 1200 × 2000 mm'],
    ],
  },
  'products/cabinas/': {
    head: ['model', 'size', 'air', 'recovery'],
    rows: [
      ['compact', '6 × 4 × 3.5 m', '18 000 m³/h', 'manual'],
      ['standard', '10 × 5 × 4 m', '25 000 m³/h', 'mechanical'],
      ['large', '16 × 6 × 5 m', '44 000 m³/h', 'mechanical'],
    ],
  },
  'products/turbines/': {
    head: ['model', 'diameter', 'power', 'speed', 'flow'],
    rows: [
      ['PRT350', '350 mm', '15 kW', '3000 rpm', '220 kg/min'],
      ['PRT450', '450 mm', '30 kW', '2250 rpm', '450 kg/min'],
    ],
  },
  'products/abrasivos/': {
    head: ['abrasive', 'grain', 'hardness'],
    rows: [
      ['oxide', '0.1–2.0 mm', '9 Mohs'],
      ['glass', '0.05–0.8 mm', '6 Mohs'],
      ['steel', '0.2–2.8 mm', '40–50 HRC'],
      ['wire', '0.4–2.0 mm', '45–55 HRC'],
    ],
  },
};

export function specTable(lang, path) {
  const table = tables[path];
  if (!table) return null;
  const i = ['pt', 'en', 'es', 'fr'].indexOf(lang);
  const word = (cell) => words[cell]?.[i] ?? cell;
  return { title: word('title'), head: table.head.map(word), rows: table.rows.map((row) => row.map(word)) };
}
