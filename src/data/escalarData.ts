import { ServiceItem, LeaderProfile, ClientSegment, ValueItem, UniquePoint, HRDiagnosticQuestion } from '../types';

export const COMPANY_INFO = {
  name: "Escalar",
  fullName: "Escalar - Consultoria em Gestão de Recursos Humanos",
  sloganHeader: "Pessoas Alinhadas. Negócios que Escalam.",
  sloganSub: "Na Escalar, transformamos talento em estratégia e pessoas em resultados sustentáveis.",
  sloganFooter: "Elevamos pessoas. Fortalecemos organizações. Geramos resultados.",
  phone: "+244 945 634 752",
  phoneFormatted: "+244 945 634 752",
  phoneRaw: "244945634752",
  email: "geral@escalar.ao",
  website: "www.escalar.ao",
  address: "Luanda, Angola",
  aboutText: "A Escalar é uma empresa angolana especializada em Consultoria em Gestão de Recursos Humanos. Apoiamos organizações a potencializar o seu maior activo: as pessoas. Com uma abordagem estratégica e personalizada, ajudamos empresas a atrair, desenvolver e reter talentos, promovendo culturas organizacionais saudáveis e resultados sustentáveis.",
  mission: "Transformar a gestão de pessoas em vantagem competitiva para os nossos clientes, impulsionando o crescimento e o sucesso das organizações.",
  promise: "Seu negócio, nossa prioridade. A sua visão. O nosso compromisso.",
};

export const SERVICES: ServiceItem[] = [
  {
    id: "recrutamento-selecao",
    title: "Recrutamento e Seleção",
    tagline: "Atração e mapeamento criterioso dos melhores talentos para o seu negócio.",
    description: "Identificamos e selecionamos profissionais altamente qualificados e alinhados com a cultura e visão estratégica da sua empresa, garantindo menor taxa de turnover e contratações assertivas.",
    iconName: "UserCheck",
    deliverables: [
      "Mapeamento e perfilagem do cargo",
      "Triagem especializada e testes comportamentais",
      "Entrevistas por competências",
      "Relatório comparativo de candidatos e parecer técnico",
      "Garantia de reposição de talentos"
    ],
    targetAudience: "Empresas que procuram preencher posições técnicas, executivas ou de liderança estratégica com máxima precisão."
  },
  {
    id: "treinamento-desenvolvimento",
    title: "Treinamento e Desenvolvimento",
    tagline: "Capacitação contínua e programas de liderança de alto impacto.",
    description: "Desenvolvemos programas de formação sob medida para elevar as competências técnicas e comportamentais das suas equipas, impulsionando a produtividade e a excelência operacional.",
    iconName: "GraduationCap",
    deliverables: [
      "Diagnóstico de Necessidades de Formação (LNT)",
      "Workshops de Liderança e Gestão de Equipas",
      "Capacitação em Atendimento ao Cliente e Comunicação",
      "Desenvolvimento de Soft Skills e Inteligência Emocional",
      "Avaliação de Eficácia do Treinamento"
    ],
    targetAudience: "Organizações que desejam capacitar as suas equipas para alcançar níveis mais elevados de desempenho."
  },
  {
    id: "gestao-desempenho",
    title: "Gestão de Desempenho",
    tagline: "Sistemas eficientes de avaliação e acompanhamento do capital humano.",
    description: "Implementamos metodologias modernas para mensurar, acompanhar e reconhecer o desempenho individual e coletivo, conectando metas individuais aos objetivos globais do negócio.",
    iconName: "TrendingUp",
    deliverables: [
      "Conceção de matrizes de avaliação de desempenho (KPIs e OKRs)",
      "Estruturação de planos de desenvolvimento individual (PDI)",
      "Sistemas de feedback 360° e 180°",
      "Mapeamento de 9-Box e gestão de sucessão",
      "Alinhamento de incentivos e reconhecimento"
    ],
    targetAudience: "Empresas que procuram transformar o desempenho dos colaboradores em métricas claras e resultados."
  },
  {
    id: "consultoria-rh",
    title: "Consultoria em RH",
    tagline: "Diagnóstico, estruturação e consultoria especializada em gestão de pessoas.",
    description: "Oferecemos assessoria estratégica integral para reorganizar, otimizar ou estruturar o departamento de Recursos Humanos da sua empresa com as melhores práticas internacionais.",
    iconName: "Briefcase",
    deliverables: [
      "Auditoria e diagnóstico completo de RH",
      "Desenho organizacional e organigramas",
      "Análise e qualificação de cargos e carreiras",
      "Estruturação de tabelas salariais e benefícios",
      "Gestão de mudança organizacional"
    ],
    targetAudience: "Empresas em fase de expansão, reestruturação ou modernização dos seus processos de RH."
  },
  {
    id: "politicas-procedimentos",
    title: "Políticas e Procedimentos de RH",
    tagline: "Estruturação normativa, manuais organizacionais e compliance de RH.",
    description: "Criamos e padronizamos manuais de conduta, regimentos internos e políticas claras que protegem a organização, asseguram o cumprimento legal e trazem transparência às relações de trabalho.",
    iconName: "FileText",
    deliverables: [
      "Manual do Colaborador e Código de Conduta",
      "Política de Recrutamento, Promoção e Desligamento",
      "Procedimentos de Higiene e Segurança no Trabalho",
      "Adequação à Lei Geral do Trabalho de Angola",
      "Processos de Onboarding e Integração de Pessoal"
    ],
    targetAudience: "Empresas que pretendem profissionalizar e normatizar o funcionamento das suas operações."
  },
  {
    id: "planeamento-estrategia",
    title: "Planeamento e Estratégia de Pessoas",
    tagline: "Alinhamento do capital humano às metas de longo prazo do negócio.",
    description: "Ajudamos os líderes empresariais a desenhar estratégias sustentáveis de gestão do talento, garantindo que a empresa tenha as pessoas certas, na posição certa, no momento certo.",
    iconName: "Compass",
    deliverables: [
      "Dimensionamento estratégico do quadro de pessoal (Workforce Planning)",
      "Definição da Cultura e Valores Organizacionais",
      "Estratégia de Atração e Employer Branding",
      "Planos de Continuidade e Sucessão Executiva",
      "Retenção de Talentos Chave"
    ],
    targetAudience: "Conselhos de Administração, CEOS e Diretores que consideram as pessoas o motor do crescimento sustentável."
  }
];

export const CLIENT_SEGMENTS: ClientSegment[] = [
  {
    id: "empresas-privadas",
    title: "Empresas Privadas",
    description: "Pequenas, médias e grandes empresas de todos os setores produtivos.",
    iconName: "Building2",
    examples: "Empresas corporativas, holdings e PMEs em Angola.",
    recommendedService: "Consultoria em RH & Gestão de Desempenho"
  },
  {
    id: "instituicoes-publicas",
    title: "Instituições Públicas",
    description: "Órgãos e entidades da administração pública que procuram eficiência e modernização.",
    iconName: "Landmark",
    examples: "Ministérios, institutos públicos e administrações locais.",
    recommendedService: "Políticas e Procedimentos de RH & Treinamento"
  },
  {
    id: "ongs-associacoes",
    title: "ONGs e Associações",
    description: "Organizações sem fins lucrativos que geram impacto social sustentável.",
    iconName: "HeartHandshake",
    examples: "Fundações, associações comunitárias e organismos internacionais.",
    recommendedService: "Planeamento e Estratégia de Pessoas"
  },
  {
    id: "industria-manufatura",
    title: "Indústrias e Manufatura",
    description: "Empresas industriais que buscam eficiência, produtividade e desenvolvimento humano.",
    iconName: "Factory",
    examples: "Unidades fabris, centros fabris e logística.",
    recommendedService: "Gestão de Desempenho & Segurança e Formação"
  },
  {
    id: "comercio-servicos",
    title: "Comércio e Serviços",
    description: "Negócios que valorizam pessoas e pretendem alcançar resultados sustentáveis.",
    iconName: "ShoppingCart",
    examples: "Redes de retalho, hotelaria, banca e serviços de consultoria.",
    recommendedService: "Recrutamento & Treinamento em Atendimento"
  },
  {
    id: "instituicoes-ensino",
    title: "Instituições de Ensino",
    description: "Escolas, universidades e centros de formação profissional.",
    iconName: "School",
    examples: "Colégios, politécnicos e universidades em Angola.",
    recommendedService: "Treinamento & Capacitação Pedagógica e de Gestão"
  },
  {
    id: "construcao-obras",
    title: "Construção e Obras",
    description: "Empresas que constroem o futuro e precisam de equipas disciplinadas e fortes.",
    iconName: "HardHat",
    examples: "Empresas de engenharia civil, infraestruturas e fiscalização.",
    recommendedService: "Recrutamento Técnico & Procedimentos de RH"
  },
  {
    id: "startups-crescimento",
    title: "Startups e Negócios em Crescimento",
    description: "Apoiamos empresas inovadoras a estruturar e escalar com o poder das pessoas.",
    iconName: "Rocket",
    examples: "Startups de tecnologia, fintechs e novos empreendimentos em Luanda.",
    recommendedService: "Estruturação Inicial de RH & Recrutamento Ágil"
  }
];

export const VALUES_LIST: ValueItem[] = [
  {
    title: "Integridade",
    description: "Atuamos com transparência ética inegociável em todos os processos e relacionamentos.",
    iconName: "ShieldCheck"
  },
  {
    title: "Respeito às Pessoas",
    description: "Colocamos o ser humano no centro de todas as decisões e estratégias organizacionais.",
    iconName: "Users"
  },
  {
    title: "Inovação",
    description: "Trazemos metodologias modernas e soluções criativas adaptadas à realidade angolana.",
    iconName: "Lightbulb"
  },
  {
    title: "Excelência",
    description: "Buscamos os mais elevados padrões de qualidade na entrega de cada serviço prestado.",
    iconName: "Award"
  },
  {
    title: "Compromisso",
    description: "Assumimos a visão do cliente como o nosso compromisso pessoal e institucional.",
    iconName: "Handshake"
  }
];

export const UNIQUE_POINTS: UniquePoint[] = [
  {
    title: "Foco em Soluções Práticas e Resultados Mensuráveis",
    description: "Entregamos ferramentas reais e mensuráveis que impactam diretamente os indicadores da sua empresa.",
    iconName: "Target"
  },
  {
    title: "Consultores Experientes e Comprometidos",
    description: "Nossa equipa reúne mais de uma década de experiência comprovada em grandes setores em Angola.",
    iconName: "UserCheck"
  },
  {
    title: "Parcerias de Confiança e Relacionamentos Duradouros",
    description: "Não somos apenas fornecedores; construímos relações sólidas e de longo prazo como parceiros estratégicos.",
    iconName: "Handshake"
  },
  {
    title: "Compromisso com Ética, Inovação e Excelência",
    description: "Guiados pelos mais altos padrões de compliance e pela paixão pelo desenvolvimento humano.",
    iconName: "Sparkles"
  }
];

export const LEADERS: LeaderProfile[] = [
  {
    id: "dimbu-simao",
    name: "Ms Dimbu Soki Simão",
    role: "Fundadora | Diretora Executiva",
    academicTitle: "Mestre em Gestão de Recursos Humanos e Desenvolvimento Organizacional",
    bio: "Dimbu Soki Simão é uma líder visionária, consultora em Recursos Humanos e empreendedora angolana, com mais de 10 anos de experiência a impulsionar o talento humano e a transformação organizacional. Com uma sólida formação académica e uma paixão genuína por pessoas, fundou a Escalar com o propósito de elevar o potencial humano e apoiar organizações no alcance da excelência sustentável.",
    quote: "Acredito que o verdadeiro crescimento das organizações começa com o desenvolvimento das pessoas.",
    photoUrl: "/src/assets/images/dimbu_simao_portrait_1786713331202.jpg",
    credentials: [
      "Mestre em Gestão de Recursos Humanos e Desenvolvimento Organizacional",
      "Mais de 10 anos de experiência em Consultoria em RH em diversos setores (banca, telecomunicações, indústria, retalho e serviços)",
      "Experiência consolidada em liderança de equipas, planeamento estratégico, desenvolvimento de talento, cultura organizacional e gestão de desempenho",
      "Reconhecida pela sua abordagem estratégica, humana e inovadora na resolução de desafios organizacionais complexos"
    ],
    purpose: "Guiada por valores de integridade, empatia e excelência, a Dimbu lidera com propósito e inspira equipas a alcançarem resultados extraordinários.",
    pillars: {
      vision: "Ser referência em consultoria de RH em Angola e além fronteiras.",
      mission: "Transformar organizações através de soluções em pessoas.",
      values: "Integridade, Excelência, Respeito e Inovação.",
      impact: "Construir ambientes de trabalho saudáveis, produtivos e sustentáveis."
    }
  },
  {
    id: "lusimanadio-simao",
    name: "Lusimanadio S Simão, MBA",
    role: "Presidente do Conselho Administrativo (PCA)",
    academicTitle: "Mestre em Gestão de Empresas - Global Management",
    bio: "Com visão estratégica e foco em resultados, Lusimanadio S Simão lidera com excelência, inovação e impacto, inspirando líderes e transformando organizações em referências de mercado em Angola e internacionalmente.",
    quote: "Liderar com propósito. Transformar pessoas. Impulsionar organizações. Gerar impacto que dura.",
    photoUrl: "/src/assets/images/lusimanadio_simao_portrait_1786713340733.jpg",
    credentials: [
      "Mestre em Gestão de Empresas - Global Management from Monarch Business School Switzerland",
      "Orador Internacional e membro do John Maxwell Leadership Team",
      "Black Belt Lean Six Sigma Certified",
      "Associate Member of CIM - Chartered Manager of Canada"
    ],
    publications: [
      "3 x Amazon Bestseller nos livros:",
      "Entrepreneurs Handbook - A Practical Guide to Business Growth in Africa",
      "The New Era of Leaders - Redefining and Reforming Leadership"
    ],
    awards: [
      "Best Mentor Award in Africa 2023",
      "African Entrepreneurs and Business Professional Award 2024"
    ]
  }
];

export const DIAGNOSTIC_QUESTIONS: HRDiagnosticQuestion[] = [
  {
    id: 1,
    question: "Qual é o principal desafio atual na gestão da sua equipa?",
    options: [
      {
        label: "Alta rotatividade (turnover) ou dificuldade em atrair talentos qualificados",
        score: 3,
        recommendation: "Recomendamos o serviço de Recrutamento e Seleção com perfilagem avançada de competências.",
        serviceId: "recrutamento-selecao"
      },
      {
        label: "Falta de alinhamento nas metas e dificuldade em avaliar o desempenho real",
        score: 3,
        recommendation: "Sua empresa necessita de uma Estruturação do Sistema de Gestão de Desempenho com KPIs/OKRs.",
        serviceId: "gestao-desempenho"
      },
      {
        label: "Necessidade de capacitar lideranças e melhorar a comunicação interna",
        score: 3,
        recommendation: "Sugerimos o Programa de Treinamento e Desenvolvimento de Lideranças sob medida.",
        serviceId: "treinamento-desempenho"
      },
      {
        label: "Processos de RH informais, sem regimento ou manuais claros",
        score: 3,
        recommendation: "O serviço de Políticas e Procedimentos de RH garantirá conformidade legal e padronização.",
        serviceId: "politicas-procedimentos"
      }
    ]
  },
  {
    id: 2,
    question: "Como está estruturado o seu departamento de Recursos Humanos?",
    options: [
      {
        label: "Ainda não temos um departamento de RH dedicado (é tratado administrativamente)",
        score: 4,
        recommendation: "Uma Consultoria em RH completa ajudará a fundar a área com práticas modernas.",
        serviceId: "consultoria-rh"
      },
      {
        label: "Temos RH funcional, mas focado maioritariamente em tarefas burocráticas/folha de pagamento",
        score: 3,
        recommendation: "Precisa evoluir para um RH Estratégico focado no Planeamento de Pessoas e Retenção.",
        serviceId: "planeamento-estrategia"
      },
      {
        label: "Temos equipa de RH estruturada, mas precisamos de especialização externa",
        score: 2,
        recommendation: "Nossos consultores podem atuar em parceria em programas específicos de Formação ou Diagnóstico.",
        serviceId: "treinamento-desempenho"
      }
    ]
  },
  {
    id: 3,
    question: "Qual é o objetivo prioritário da sua organização para os próximos 12 meses?",
    options: [
      {
        label: "Escalar operações e contratar novas equipas mantendo a qualidade",
        score: 3,
        recommendation: "Planeamento e Estratégia de Pessoas associado a Recrutamento Especializado.",
        serviceId: "recrutamento-selecao"
      },
      {
        label: "Aumentar a produtividade, engajamento e motivação dos colaboradores atuais",
        score: 3,
        recommendation: "Capacitação em Treinamento & Sistemas de Avaliação de Desempenho.",
        serviceId: "gestao-desempenho"
      },
      {
        label: "Proteger a empresa juridicamente com regimentos internos e manuais normativos",
        score: 3,
        recommendation: "Manual de Políticas, Código de Conduta e Procedimentos de RH.",
        serviceId: "politicas-procedimentos"
      }
    ]
  }
];
