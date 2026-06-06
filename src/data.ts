export interface ContactLink {
  id: string;
  title: string;
  subtitle?: string;
  url: string;
  icon: string; // lucide icon name
  primary: boolean; // highlighted style
  category: 'social' | 'contact' | 'location' | 'business';
  buttonVariant?: 'default' | 'accent' | 'dark'; // customizable visual styles inspired by the upload
}

export interface BusinessInfo {
  name: string;
  tagline: string;
  description: string;
  address: string;
  hours: string[];
  phone: string;
  email: string;
}

export const initialBusinessInfo: BusinessInfo = {
  name: "Farmgreens",
  tagline: "Cultivando frescor, colhendo saúde",
  description: "Entregamos hortaliças hidropônicas, vegetais orgânicos e microverdes premium colhidos no dia diretamente na sua mesa.",
  address: "Av. das Nações Unidas, 14401 - Chácara Santo Antônio, São Paulo - SP",
  hours: [
    "Segunda a Sexta: 08:00 às 18:00",
    "Sábado: 08:00 às 13:00",
    "Domingo: Fechado"
  ],
  phone: "+55 (11) 99999-8888",
  email: "contato@farmgreens.com.br"
};

export const initialLinks: ContactLink[] = [
  {
    id: "whatsapp",
    title: "WhatsApp Vendas & Pedidos",
    subtitle: "Fale direto com nossa equipe e monte seu carrinho",
    url: "https://wa.me/5511999998888?text=Ol%C3%A1%2C%20gostaria%20de%20fazer%20um%20pedido%20na%20Farmgreens%21",
    icon: "MessageSquare",
    primary: true,
    category: "contact",
    buttonVariant: "default"
  },
  {
    id: "catalog",
    title: "Catálogo de Produtos Frescos",
    subtitle: "Consulte nossa colheita da semana e tabela de preços",
    url: "#catalog",
    icon: "BookOpen",
    primary: true,
    category: "business",
    buttonVariant: "accent"
  },
  {
    id: "instagram",
    title: "Siga-nos no Instagram",
    subtitle: "@farmgreens - Bastidores da estufa, receitas e dicas",
    url: "https://instagram.com",
    icon: "Instagram",
    primary: false,
    category: "social",
    buttonVariant: "dark"
  },
  {
    id: "location",
    title: "Nossa Localização no Maps",
    subtitle: "Visite nossa estufa urbana e retire seu pedido",
    url: "https://google.com/maps",
    icon: "MapPin",
    primary: false,
    category: "location",
    buttonVariant: "default"
  },
  {
    id: "email",
    title: "E-mail Corporativo / Parcerias",
    subtitle: "Para restaurantes, mercados e eventos",
    url: "mailto:contato@farmgreens.com.br",
    icon: "Mail",
    primary: false,
    category: "business",
    buttonVariant: "dark"
  }
];

export const weeklySpecial = {
  title: "Cesta Orgânica da Semana 🧺",
  description: "Mix gourmet de microverdes, alface americana, manjericão roxo rústico, tomate cereja doce e rúcula fresca colhida hoje.",
  price: "R$ 49,90",
  badge: "Destaque da Colheita"
};
