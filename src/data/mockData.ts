// ==================== INTERFACES ====================

export interface Aula {
  id: number;
  titulo: string;
  duracao: string;
  tipo: "video" | "pdf" | "quiz";
  concluida: boolean;
}

export interface Modulo {
  id: number;
  slug: string;
  titulo: string;
  descricao: string;
  duracao: string;
  totalAulas: number;
  thumbnail: string;
  bloqueado: boolean;
  aulas: Aula[];
}

export interface Plano {
  id: string;
  nome: string;
  preco: number;
  parcelamento: string;
  destaque: boolean;
  beneficios: string[];
  ctaLabel: string;
}

export interface Testemunho {
  id: number;
  nome: string;
  papel: string;
  cidade: string;
  citacao: string;
  avatar: string;
  estrelas: number;
  resultado: string;
}

export interface Faq {
  pergunta: string;
  resposta: string;
}

export interface Material {
  id: number;
  titulo: string;
  descricao: string;
  tipo: "pdf" | "planilha" | "template" | "checklist";
  tamanho: string;
}

export interface PostComunidade {
  id: number;
  autorNome: string;
  autorAvatar: string;
  tempo: string;
  conteudo: string;
  curtidas: number;
  comentarios: number;
}

export interface Instrutor {
  nome: string;
  bio: string;
  foto: string;
  credenciais: string[];
  stats: { label: string; valor: string }[];
}

export interface Oferta {
  titulo: string;
  descricao: string;
  preco: number;
  parcelamento?: string;
  beneficios: string[];
  ctaLabel: string;
}

// ==================== EXPORTED DATA ====================

export const stats = [
  { label: "Alunos Formados", valor: "12.847+" },
  { label: "Avaliação Média", valor: "4.9/5" },
  { label: "Dias para Resultados", valor: "90" },
  { label: "Garantia de Reembolso", valor: "30 dias" },
];

export const modulos: Modulo[] = [
  {
    id: 1,
    slug: "fundamentos-do-marketing-digital",
    titulo: "Fundamentos do Marketing Digital",
    descricao: "Aprenda as bases do marketing digital moderno e estratégias comprovadas",
    duracao: "2h 45min",
    totalAulas: 8,
    thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
    bloqueado: false,
    aulas: [
      { id: 1, titulo: "Introdução ao Marketing Digital", duracao: "12min", tipo: "video", concluida: true },
      { id: 2, titulo: "Os Pilares do Marketing Digital", duracao: "18min", tipo: "video", concluida: true },
      { id: 3, titulo: "Mentalidade Empreendedora", duracao: "15min", tipo: "video", concluida: false },
      { id: 4, titulo: "Ferramentas Essenciais", duracao: "10min", tipo: "pdf", concluida: false },
      { id: 5, titulo: "Planejamento Estratégico", duracao: "20min", tipo: "video", concluida: false },
      { id: 6, titulo: "Quiz: Conceitos Básicos", duracao: "5min", tipo: "quiz", concluida: false },
    ],
  },
  {
    id: 2,
    slug: "trafego-pago-do-zero",
    titulo: "Tráfego Pago do Zero ao Avançado",
    descricao: "Domine Google Ads, Facebook Ads e outras plataformas de publicidade",
    duracao: "4h 20min",
    totalAulas: 12,
    thumbnail: "https://images.unsplash.com/photo-1460925895917-aeb19be489c7?w=600&h=400&fit=crop",
    bloqueado: false,
    aulas: [
      { id: 1, titulo: "Introdução ao Tráfego Pago", duracao: "15min", tipo: "video", concluida: true },
      { id: 2, titulo: "Google Ads Completo", duracao: "25min", tipo: "video", concluida: true },
      { id: 3, titulo: "Facebook Ads Estratégico", duracao: "30min", tipo: "video", concluida: false },
      { id: 4, titulo: "Segmentação de Público", duracao: "18min", tipo: "video", concluida: false },
    ],
  },
  {
    id: 3,
    slug: "copywriting-que-converte",
    titulo: "Copywriting que Converte",
    descricao: "Escreva textos poderosos que vendem e engajam sua audiência",
    duracao: "2h 15min",
    totalAulas: 9,
    thumbnail: "https://images.unsplash.com/photo-1455390883262-7f195fc99f26?w=600&h=400&fit=crop",
    bloqueado: true,
    aulas: [],
  },
  {
    id: 4,
    slug: "funis-de-vendas",
    titulo: "Funis de Vendas Automatizados",
    descricao: "Construa funis de vendas que funcionam 24/7 gerando resultados",
    duracao: "3h 30min",
    totalAulas: 11,
    thumbnail: "https://images.unsplash.com/photo-1454122635365-43dcf1dab527?w=600&h=400&fit=crop",
    bloqueado: true,
    aulas: [],
  },
  {
    id: 5,
    slug: "instagram-e-conteudo",
    titulo: "Instagram e Estratégia de Conteúdo",
    descricao: "Crie conteúdo viral e monetize sua presença no Instagram",
    duracao: "2h 50min",
    totalAulas: 10,
    thumbnail: "https://images.unsplash.com/photo-1611532736579-6b16e2b50449?w=600&h=400&fit=crop",
    bloqueado: true,
    aulas: [],
  },
  {
    id: 6,
    slug: "email-marketing",
    titulo: "Email Marketing e Automação",
    descricao: "Use email marketing para construir relacionamentos lucrativos",
    duracao: "2h 40min",
    totalAulas: 9,
    thumbnail: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=600&h=400&fit=crop",
    bloqueado: true,
    aulas: [],
  },
  {
    id: 7,
    slug: "analise-de-dados",
    titulo: "Análise de Dados e Métricas",
    descricao: "Entenda seus números e tome decisões baseadas em dados",
    duracao: "2h 25min",
    totalAulas: 8,
    thumbnail: "https://images.unsplash.com/photo-1557821552-17105176677c?w=600&h=400&fit=crop",
    bloqueado: true,
    aulas: [],
  },
  {
    id: 8,
    slug: "escala-e-delegacao",
    titulo: "Escala, Delegação e Equipe",
    descricao: "Expanda seu negócio construindo uma equipe de alta performance",
    duracao: "2h 35min",
    totalAulas: 9,
    thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
    bloqueado: true,
    aulas: [],
  },
];

export const planos: Plano[] = [
  {
    id: "essencial",
    nome: "Aceleração Essencial",
    preco: 297,
    parcelamento: "12x de R$29,90",
    destaque: false,
    beneficios: [
      "Acesso aos 2 primeiros módulos",
      "Comunidade exclusiva",
      "Suporte por email",
      "Certificado digital",
    ],
    ctaLabel: "Começar Agora",
  },
  {
    id: "completa",
    nome: "Aceleração Completa",
    preco: 497,
    parcelamento: "12x de R$49,90",
    destaque: true,
    beneficios: [
      "Acesso a todos os 8 módulos",
      "Comunidade exclusiva",
      "Suporte prioritário",
      "Certificado digital",
      "Bônus: 5 templates prontos",
      "Bônus: Ferramentas recomendadas",
      "Acesso vitalício",
      "30 dias de garantia 100%",
    ],
    ctaLabel: "Quero Começar Agora",
  },
];

export const upsellOffer: Oferta = {
  titulo: "Mentoria em Grupo - 3 Meses",
  descricao: "Acelere seus resultados com mentoria semanal e suporte direto. Você aproveita os próximos 90 dias enquanto temos vagas disponíveis.",
  preco: 997,
  parcelamento: "3x de R$349",
  beneficios: [
    "4 mentorias ao vivo por mês (segunda-feira)",
    "Feedback direto em seus projetos",
    "Grupo privado no WhatsApp",
    "Acesso antecipado a novo conteúdo",
    "Consultoria 1:1 (2 horas incluídas)",
  ],
  ctaLabel: "Sim, quero a mentoria!",
};

export const downsellOffer: Oferta = {
  titulo: "Guia Rápido: Os 10 Funis que Mais Convertem",
  descricao: "Um e-book exclusivo com os 10 funis de vendas mais eficazes do mercado. Templates, scripts e passo a passo pronto para usar.",
  preco: 47,
  beneficios: [
    "10 modelos de funis prontos",
    "Scripts de copywriting",
    "Checklist de implementação",
    "Estudo de casos reais",
  ],
  ctaLabel: "Quero o E-book",
};

export const testemunhos: Testemunho[] = [
  {
    id: 1,
    nome: "Marina Silva",
    papel: "Empreendedora Digital",
    cidade: "São Paulo",
    citacao: "Consegui aumentar meu faturamento em 340% em apenas 6 meses. Os módulos são práticos e diretos ao ponto.",
    avatar: "MS",
    estrelas: 5,
    resultado: "+340% faturamento",
  },
  {
    id: 2,
    nome: "Carlos Mendes",
    papel: "Consultor de Marketing",
    cidade: "Rio de Janeiro",
    citacao: "Excelente investimento! O conhecimento adquirido transformou minha forma de vender e gerar leads qualificados.",
    avatar: "CM",
    estrelas: 5,
    resultado: "300+ leads/mês",
  },
  {
    id: 3,
    nome: "Juliana Costa",
    papel: "Produtora de Conteúdo",
    cidade: "Belo Horizonte",
    citacao: "Saí de 0 seguidores para 50k em 4 meses aplicando as estratégias. Gratidão total!",
    avatar: "JC",
    estrelas: 5,
    resultado: "50k seguidores",
  },
  {
    id: 4,
    nome: "Felipe Oliveira",
    papel: "Proprietário de E-commerce",
    cidade: "Curitiba",
    citacao: "O módulo de funis transformou meu e-commerce. A taxa de conversão subiu de 1.2% para 4.8%.",
    avatar: "FO",
    estrelas: 5,
    resultado: "+300% conversão",
  },
  {
    id: 5,
    nome: "Beatriz Ferreira",
    papel: "Gestora de Redes Sociais",
    cidade: "Salvador",
    citacao: "Finalmente entendi como monetizar meu trabalho. Passei de R$0 para R$15k/mês em 90 dias.",
    avatar: "BF",
    estrelas: 5,
    resultado: "R$15k/mês",
  },
  {
    id: 6,
    nome: "Ricardo Santos",
    papel: "Afiliado Digital",
    cidade: "Brasília",
    citacao: "O curso pagou por si mesmo na primeira semana. Recomendo para todo mundo que quer crescer.",
    avatar: "RS",
    estrelas: 5,
    resultado: "ROI 800%",
  },
];

export const faqs: Faq[] = [
  {
    pergunta: "Por quanto tempo tenho acesso ao curso?",
    resposta: "Você tem acesso vitalício! Uma vez que você se inscrever, poderá acessar todo o conteúdo para sempre, mesmo após novos módulos serem adicionados.",
  },
  {
    pergunta: "Qual é a garantia?",
    resposta: "Se você não estiver 100% satisfeito nos primeiros 30 dias, devolvemos seu dinheiro sem fazer perguntas. Sem risco algum!",
  },
  {
    pergunta: "Preciso de experiência prévia?",
    resposta: "Não! O curso começa do zero. Se você nunca trabalhou com marketing digital, este é o lugar perfeito para começar.",
  },
  {
    pergunta: "Como funciona o suporte?",
    resposta: "Você terá acesso à comunidade exclusiva onde pode tirar dúvidas com outros alunos e com a equipe. Respondemos em até 24 horas.",
  },
  {
    pergunta: "Posso acessar no celular?",
    resposta: "Sim! Todo o conteúdo é otimizado para mobile. Você pode estudar em qualquer lugar, a qualquer hora.",
  },
  {
    pergunta: "Quando começo a ver resultados?",
    resposta: "Alguns alunos começam a ver resultados em 2-3 semanas. Mas garantimos que se você seguir o sistema, verá mudanças significativas em 90 dias.",
  },
  {
    pergunta: "Posso compartilhar minha conta?",
    resposta: "Não. Cada aluno recebe uma conta pessoal. Compartilhamento de login viola nossos termos e pode resultar em cancelamento.",
  },
  {
    pergunta: "Há certificação ao final?",
    resposta: "Sim! Você recebe um certificado digital verificável que comprova sua conclusão do curso.",
  },
];

export const materiais: Material[] = [
  {
    id: 1,
    titulo: "Planilha de Análise de Funis",
    descricao: "Modelo Excel pronto para calcular ROI e taxas de conversão",
    tipo: "planilha",
    tamanho: "1.2 MB",
  },
  {
    id: 2,
    titulo: "Template de Email Marketing",
    descricao: "3 templates profissionais que você pode usar imediatamente",
    tipo: "template",
    tamanho: "2.1 MB",
  },
  {
    id: 3,
    titulo: "Checklist de Lançamento",
    descricao: "Passo a passo completo para seu primeiro lançamento online",
    tipo: "checklist",
    tamanho: "350 KB",
  },
  {
    id: 4,
    titulo: "Guia de Segmentação",
    descricao: "PDF com as melhores práticas de segmentação de público",
    tipo: "pdf",
    tamanho: "1.8 MB",
  },
  {
    id: 5,
    titulo: "Scripts de Vendas",
    descricao: "5 scripts prontos para usar em suas chamadas de venda",
    tipo: "pdf",
    tamanho: "950 KB",
  },
  {
    id: 6,
    titulo: "Matriz de Estratégia",
    descricao: "Template para planejamento estratégico de marketing",
    tipo: "template",
    tamanho: "1.5 MB",
  },
  {
    id: 7,
    titulo: "Ferramentas Recomendadas",
    descricao: "Lista completa de ferramentas com comparação de preços",
    tipo: "pdf",
    tamanho: "2.3 MB",
  },
  {
    id: 8,
    titulo: "Calendário de Conteúdo",
    descricao: "Modelo para organizar sua estratégia de conteúdo",
    tipo: "template",
    tamanho: "1.1 MB",
  },
  {
    id: 9,
    titulo: "Análise de Concorrentes",
    descricao: "Framework para analisar e aprender com seus concorrentes",
    tipo: "planilha",
    tamanho: "1.4 MB",
  },
  {
    id: 10,
    titulo: "Roteiro de Vídeo",
    descricao: "Template para criar roteiros de vídeos que convertem",
    tipo: "template",
    tamanho: "680 KB",
  },
];

export const postsComunidade: PostComunidade[] = [
  {
    id: 1,
    autorNome: "Ana Carolina",
    autorAvatar: "AC",
    tempo: "há 2 horas",
    conteudo: "Consegui meu primeiro cliente usando a estratégia do módulo 2! Muito obrigada, o curso é excelente 🎉",
    curtidas: 24,
    comentarios: 5,
  },
  {
    id: 2,
    autorNome: "Gabriel Costa",
    autorAvatar: "GC",
    tempo: "há 6 horas",
    conteudo: "Alguém mais está usando Google Ads? Tenho uma dúvida sobre segmentação que não consegui responder sozinho.",
    curtidas: 12,
    comentarios: 8,
  },
  {
    id: 3,
    autorNome: "Patricia Lima",
    autorAvatar: "PL",
    tempo: "há 1 dia",
    conteudo: "Meu funnel de vendas finalmente está funcionando! Saí de 0 para 50 leads por semana em apenas 21 dias.",
    curtidas: 56,
    comentarios: 15,
  },
  {
    id: 4,
    autorNome: "Marcos Ribeiro",
    autorAvatar: "MR",
    tempo: "há 1 dia",
    conteudo: "Estou no módulo 3 e já estou pensando grande. A mentalidade mudou completamente!",
    curtidas: 18,
    comentarios: 4,
  },
  {
    id: 5,
    autorNome: "Fernanda Guedes",
    autorAvatar: "FG",
    tempo: "há 2 dias",
    conteudo: "Compartilhando meu resultado de 90 dias: +450% em faturamento! Obrigada pelo conhecimento compartilhado.",
    curtidas: 89,
    comentarios: 22,
  },
  {
    id: 6,
    autorNome: "Lucas Martins",
    autorAvatar: "LM",
    tempo: "há 2 dias",
    conteudo: "Alguém pode recomendar uma ferramenta boa para automação? Preciso otimizar meu processo.",
    curtidas: 9,
    comentarios: 11,
  },
  {
    id: 7,
    autorNome: "Camila Souza",
    autorAvatar: "CS",
    tempo: "há 3 dias",
    conteudo: "Finalmente lancei meu primeiro produto digital! Todas as estratégias do curso funcionaram perfeitamente.",
    curtidas: 45,
    comentarios: 12,
  },
  {
    id: 8,
    autorNome: "Roberto Santos",
    autorAvatar: "RS",
    tempo: "há 3 dias",
    conteudo: "Qual é a melhor forma de escalar um funnel que já está convertendo? Dica de ouro aqui na comunidade...",
    curtidas: 33,
    comentarios: 9,
  },
];

export const instrutor: Instrutor = {
  nome: "Gustavo Ferreira",
  bio: "Empreendedor digital com mais de 10 anos de experiência em marketing. Ajudei mais de 12.000 pessoas a criar e escalar seus negócios online. Especialista em funis de vendas, tráfego pago e automação.",
  foto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  credenciais: [
    "Certificado Google Ads Expert",
    "Especialista Facebook Ads Blueprint",
    "Certificado em Inbound Marketing",
    "Mentor de 50+ empresários de sucesso",
  ],
  stats: [
    { label: "Alunos Formados", valor: "12.847" },
    { label: "Empresas Criadas", valor: "342" },
    { label: "Faturamento Gerado", valor: "R$58.9M+" },
    { label: "Anos de Experiência", valor: "10+" },
  ],
};

export const benefits = [
  {
    icon: "zap",
    titulo: "100% Prático",
    descricao: "Conteúdo focado em aplicação real. Você aprende fazendo desde a primeira aula.",
  },
  {
    icon: "users",
    titulo: "Comunidade Exclusiva",
    descricao: "Conecte-se com mais de 12 mil empreendedores digitais como você.",
  },
  {
    icon: "trophy",
    titulo: "Certificação Reconhecida",
    descricao: "Receba um certificado digital que comprova sua qualificação profissional.",
  },
  {
    icon: "shield",
    titulo: "Garantia 100%",
    descricao: "30 dias de garantia. Se não gostar, devolvemos seu dinheiro integralmente.",
  },
  {
    icon: "clock",
    titulo: "Acesso Vitalício",
    descricao: "Estude no seu ritmo. Acesso permanente a todo o conteúdo para sempre.",
  },
  {
    icon: "heart",
    titulo: "Suporte Dedicado",
    descricao: "Dúvidas? Nossa equipe responde em até 24 horas para ajudá-lo.",
  },
];
