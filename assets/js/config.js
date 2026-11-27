/* ==========================================================================
   AGROPECUÁRIA DO KIKE — CONFIGURAÇÃO CENTRAL
   Fontes (conferidas em 27/11/2026):
   • Instagram @agropecuariadokike (bio, destaques, posts de horário, entrega,
     cartão fidelidade e adoção; fotos)
   • Perfil da Empresa no Google (endereço, telefone, nota, avaliações, descrição)
   ========================================================================== */
window.SITE_CONFIG = {
  business: {
    name: 'Agropecuária do Kike',
    slogan: 'Aqui você encontra o melhor para o seu pet!',
    about: 'Oferecemos os melhores produtos do mercado pet, ferragens, pesca, jardinagem, entre outros, acompanhado de um bom preço e um atendimento de excelência, com todo o respeito e carinho que você, sua família e seu pet merecem!',
  },

  contact: {
    whatsapp: { number: '5547997303399', display: '(47) 99730-3399' },
    instagram: { handle: '@agropecuariadokike', url: 'https://www.instagram.com/agropecuariadokike' },
  },

  messages: {
    general: 'Olá! Vim pelo site da Agropecuária do Kike e gostaria de fazer um pedido.',
    delivery: 'Olá! Vim pelo site e gostaria de pedir com entrega.',
    category: 'Olá! Vim pelo site e queria saber sobre produtos de {categoria}.',
  },

  address: {
    street: 'Av. Eugênio Krause, 4201',
    district: 'Armação',
    city: 'Penha',
    state: 'SC',
    zip: '88385-000',
    landmark: 'Logo após a curva da Sorveteria Cosme',
    geo: { lat: -26.7931446, lng: -48.6156717 },
    mapsQuery: 'Agropecuária do Kike, Av. Eugênio Krause, 4201 - Armação, Penha - SC',
  },

  // Post "Novo horário de verão" (não fecha para o almoço). Confirme no inverno.
  // days: 0 = domingo … 6 = sábado
  hours: [
    { label: 'Segunda a sábado', days: [1, 2, 3, 4, 5, 6], ranges: [['08:00', '18:30']] },
    { label: 'Domingo', days: [0], ranges: [['08:00', '12:00']] },
  ],
  hoursNote: 'Não fechamos para o almoço.',

  rating: { value: '5,0', count: 201, source: 'Google', checkedAt: 'novembro de 2026' },

  // Destaques do Instagram + descrição do Google
  categories: [
    { name: 'Cães', icon: '🐶', topic: 'cães' },
    { name: 'Gatos', icon: '🐈', topic: 'gatos' },
    { name: 'Aves', icon: '🦜', topic: 'aves' },
    { name: 'Roedores', icon: '🐹', topic: 'roedores' },
    { name: 'Medicamentos', icon: '💊', topic: 'medicamentos' },
    { name: 'Pesca', icon: '🎣', topic: 'pesca' },
    { name: 'Jardinagem', icon: '🪴', topic: 'jardinagem' },
    { name: 'Praia', icon: '🏖️', topic: 'praia' },
    { name: 'Ferragens', icon: '🔧', topic: 'ferragens' },
  ],

  // Post "Seu pet precisa? A gente entrega!"
  delivery: {
    title: 'Seu pet precisa? A gente entrega!',
    when: 'Todos os dias',
    points: ['Entregamos no conforto do seu lar', 'Atendimento personalizado', 'Preços incríveis', 'Variedade'],
  },

  gallery: [
    { src: 'assets/img/fotos/fachada-equipe', alt: 'Fachada da Agropecuária do Kike com a equipe na porta', tag: 'A loja' },
    { src: 'assets/img/fotos/coelhos', alt: 'Filhotes de coelho no colo', tag: 'Roedores' },
    { src: 'assets/img/fotos/produtos-racao', alt: 'Pacotes de ração na prateleira', tag: 'Rações' },
    { src: 'assets/img/fotos/produtos-racao-umida', alt: 'Latas de ração úmida no balcão', tag: 'Rações' },
    { src: 'assets/img/fotos/produtos-medicamento', alt: 'Medicamento veterinário na loja', tag: 'Medicamentos' },
  ],

  reviews: {
    enabled: true,
    items: [
      { author: 'Michelli K.', text: 'Encontro tudo que preciso, equipe show de bola.' },
      { author: 'Andréa P.', text: 'Atendimento nota 10, variedade incrível de produtos bons.' },
      { author: 'Celio A.', text: 'Melhor agropecuária da região […]. Lugar top, tem tudo que precisa.' },
    ],
  },

  faq: [
    { q: 'Vocês entregam?', a: 'Sim, todos os dias. Faça seu pedido pelo WhatsApp {whatsapp}.' },
    { q: 'Qual o horário?', a: '{horarios}' },
    { q: 'Onde fica a loja?', a: 'Na {endereco}. {referencia}.' },
    { q: 'Tem cartão fidelidade?', a: 'Sim! Pergunte no caixa ou pelo WhatsApp como funciona.' },
    { q: 'Vocês têm animais para adoção?', a: 'A loja divulga animais para adoção no Instagram {instagram}. Acompanhe os destaques “Adoção”.' },
  ],
};
