// Home page text. Edit here.
//
// IMPORTANT: every value in `projects[].specs` is INVENTED sample data.
// Replace it with real figures, then set SPECS_ARE_SAMPLES to false.
// While it is true, the page labels each set of specs as a sample.
export const SPECS_ARE_SAMPLES = true;

// Same order in every language: machines, halls, blast wheels, abrasives.
export const productImages = [
  { path: 'products/sablageturbines/', img: 'full/67-46a1ae.webp' },
  { path: 'products/cabinas/', img: 'full/20220927-090530-bfcb9mw-7afd27.webp' },
  { path: 'products/turbines/', img: 'full/turbinas-4e4368.webp' },
  { path: 'products/abrasivos/', img: 'full/steel-shotjpg-38ff4c.webp' },
];

export const projects = [
  { path: 'references/cabina_decapagem_2023/', year: 2023, type: 'hall', sector: 'foundry', specs: ['8 × 5 × 4.5 m', '2 × 22 000 m³/h'] },
  { path: 'references/turbina_PRT450_2023/', year: 2023, type: 'prt450', sector: null, specs: ['Ø 450 mm', '30 kW', '450 kg/min'] },
  { path: 'references/turbinas_PRT350_2023/', year: 2023, type: 'prt350', sector: null, specs: ['Ø 350 mm', '15 kW', '220 kg/min'] },
  { path: 'references/granalhadora_rolos_2022/', year: 2022, type: 'roller', sector: 'steel', specs: ['1500 × 500 mm', '8 × 15 kW', '0.5–4 m/min'] },
  { path: 'references/cabina_decapagem_2022_2/', year: 2022, type: 'hall', sector: 'metalwork', specs: ['12 × 6 × 5 m', '30 000 m³/h'] },
  { path: 'references/cabina_decapagem_2022/', year: 2022, type: 'hall', sector: null, specs: ['10 × 5 × 4 m', '25 000 m³/h'] },
];

export const text = {
  pt: {
    headline: 'Equipamentos para decapagem e granalhagem',
    intro: 'Desde 1990, a PREFER projecta, desenvolve e fabrica instalações completas de decapagem e granalhagem, adaptadas aos requisitos de cada cliente.',
    contact: 'Contacte-nos', more: 'Saber mais', view: 'Ver projecto', all: 'Ver todas as referências',
    productsTitle: 'Os nossos produtos',
    products: ['Concepção, fabrico e instalação de granalhadoras para diferentes tipos de peça.', 'Cabinas e sistemas de decapagem à medida das suas dimensões e produção.', 'Turbinas patenteadas PRT®, com palheta curva em metal duro.', 'Uma vasta gama de abrasivos, com máquinas de ensaio para validar resultados.'],
    servicesTitle: 'O que fazemos',
    services: [['Projecto e engenharia', 'Modernização de equipamentos existentes e desenvolvimento de novas soluções de decapagem e pintura.'], ['Assistência técnica', 'Inspecção periódica, manutenção preventiva e manutenção curativa.'], ['Consumíveis', 'Peças originais, desenvolvimento de novas peças, acessórios e abrasivos.']],
    projectsTitle: 'Projectos recentes',
    types: { hall: 'Cabina de decapagem', prt450: 'Montagem de turbina PRT450', prt350: 'Montagem de turbina PRT350', roller: 'Granalhadora de rolos' },
    sectors: { foundry: 'Fundição', steel: 'Construção metálica', metalwork: 'Metalomecânica' },
    labels: { hall: ['Dimensões', 'Aspiração'], wheel: ['Diâmetro', 'Potência', 'Caudal'], roller: ['Passagem', 'Turbinas', 'Velocidade'] },
    sample: 'Valores de exemplo, por confirmar',
    help: 'Como podemos ajudar?', email: 'Enviar email',
  },
  en: {
    headline: 'Equipment for blasting and shot blasting',
    intro: 'Since 1990, PREFER has designed, developed and manufactured complete blasting and shot blasting installations, adapted to each client’s requirements.',
    contact: 'Contact us', more: 'Read more', view: 'View project', all: 'See all references',
    productsTitle: 'Our products',
    products: ['Shot blasting machines for different kinds of parts, from design to installation.', 'Blasting halls and systems built around your dimensions and production.', 'Patented PRT® blast wheels with curved carbide blades.', 'A wide range of abrasives, with test machines to confirm results.'],
    servicesTitle: 'What we do',
    services: [['Project and engineering', 'Modernising existing equipment and developing new blasting and painting solutions.'], ['Technical assistance', 'Periodic inspection, preventive maintenance and curative maintenance.'], ['Consumables', 'Original parts, new part development, accessories and abrasives.']],
    projectsTitle: 'Recent projects',
    types: { hall: 'Blasting hall', prt450: 'PRT450 blast wheel installation', prt350: 'PRT350 blast wheel installation', roller: 'Roller conveyor blasting machine' },
    sectors: { foundry: 'Foundry', steel: 'Steel construction', metalwork: 'Metalworking' },
    labels: { hall: ['Dimensions', 'Extraction'], wheel: ['Diameter', 'Power', 'Throughput'], roller: ['Opening', 'Wheels', 'Speed'] },
    sample: 'Sample figures, to be confirmed',
    help: 'How can we help you?', email: 'Email us',
  },
  es: {
    headline: 'Equipos para decapado y granallado',
    intro: 'Desde 1990, PREFER diseña, desarrolla y fabrica instalaciones completas de decapado y granallado, adaptadas a los requisitos de cada cliente.',
    contact: 'Contáctenos', more: 'Saber más', view: 'Ver proyecto', all: 'Ver todas las referencias',
    productsTitle: 'Nuestros productos',
    products: ['Diseño, fabricación e instalación de granalladoras para distintos tipos de pieza.', 'Cabinas y sistemas de decapado a la medida de sus dimensiones y producción.', 'Turbinas PRT® patentadas, con paletas curvas de carburo.', 'Una amplia gama de abrasivos, con máquinas de ensayo para validar resultados.'],
    servicesTitle: 'Qué hacemos',
    services: [['Proyecto e ingeniería', 'Modernización de equipos existentes y desarrollo de nuevas soluciones de decapado y pintura.'], ['Asistencia técnica', 'Inspección periódica, mantenimiento preventivo y mantenimiento curativo.'], ['Consumibles', 'Piezas originales, desarrollo de piezas nuevas, accesorios y abrasivos.']],
    projectsTitle: 'Proyectos recientes',
    types: { hall: 'Cabina de decapado', prt450: 'Montaje de turbina PRT450', prt350: 'Montaje de turbina PRT350', roller: 'Granalladora de rodillos' },
    sectors: { foundry: 'Fundición', steel: 'Construcción metálica', metalwork: 'Metalmecánica' },
    labels: { hall: ['Dimensiones', 'Aspiración'], wheel: ['Diámetro', 'Potencia', 'Caudal'], roller: ['Paso', 'Turbinas', 'Velocidad'] },
    sample: 'Cifras de ejemplo, por confirmar',
    help: '¿Cómo podemos ayudarle?', email: 'Enviar email',
  },
  fr: {
    headline: 'Équipements de sablage et de grenaillage',
    intro: 'Depuis 1990, PREFER conçoit, développe et fabrique des installations complètes de sablage et de grenaillage, adaptées aux exigences de chaque client.',
    contact: 'Contactez-nous', more: 'En savoir plus', view: 'Voir le projet', all: 'Voir toutes les références',
    productsTitle: 'Nos produits',
    products: ['Conception, fabrication et installation de grenailleuses pour différents types de pièces.', 'Cabines et systèmes de sablage adaptés à vos dimensions et à votre production.', 'Turbines PRT® brevetées, à palettes incurvées en carbure.', 'Une large gamme d’abrasifs, avec des machines d’essai pour valider les résultats.'],
    servicesTitle: 'Nos métiers',
    services: [['Projet et ingénierie', 'Modernisation d’équipements existants et développement de nouvelles solutions de décapage et de peinture.'], ['Assistance technique', 'Inspection périodique, maintenance préventive et maintenance curative.'], ['Consommables', 'Pièces d’origine, développement de nouvelles pièces, accessoires et abrasifs.']],
    projectsTitle: 'Projets récents',
    types: { hall: 'Cabine de sablage', prt450: 'Montage d’une turbine PRT450', prt350: 'Montage d’une turbine PRT350', roller: 'Grenailleuse à rouleaux' },
    sectors: { foundry: 'Fonderie', steel: 'Construction métallique', metalwork: 'Métallurgie' },
    labels: { hall: ['Dimensions', 'Aspiration'], wheel: ['Diamètre', 'Puissance', 'Débit'], roller: ['Passage', 'Turbines', 'Vitesse'] },
    sample: 'Valeurs d’exemple, à confirmer',
    help: 'Comment pouvons-nous vous aider ?', email: 'Écrivez-nous',
  },
};
