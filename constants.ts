export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: string;
  image: string;
  isChefRecommended?: boolean;
  tags?: string[];
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "1",
    name: "Fungo d'Oro",
    description: "Our signature mushroom-shaped pizza with porcini, truffle oil, mozzarella di bufala, and fresh thyme on a stone-ground base.",
    price: "14€ – 18€",
    category: "Gourmet Pizzas",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800",
    isChefRecommended: true,
    tags: ["Signature", "Truffle", "Bufala"]
  },
  {
    id: "2",
    name: "Carciofo di Stagione",
    description: "Seasonal artichoke pizza with roasted Sicilian artichokes, pecorino cheese, lemon zest, and extra virgin olive oil.",
    price: "13€ – 16€",
    category: "Gourmet Pizzas",
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&q=80&w=800",
    tags: ["Seasonal", "Vegetarian"]
  },
  {
    id: "3",
    name: "Cornicione Ripieno",
    description: "Gourmet stuffed crust pizza filled with ricotta and spinach, topped with San Marzano tomatoes, basil, and aged Parmigiano.",
    price: "16€ – 20€",
    category: "Gourmet Pizzas",
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&q=80&w=800",
    isChefRecommended: true,
    tags: ["Gourmet", "Stuffed Crust"]
  },
  {
    id: "4",
    name: "Antipasto Rustico Siciliano",
    description: "Traditional Sicilian antipasto with grilled vegetables, cured meats, local cheeses, olives, and sun-dried tomatoes.",
    price: "18€",
    category: "Traditional Sicilian Dishes",
    image: "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&q=80&w=800",
    tags: ["Sharing", "Local Cheeses"]
  },
  {
    id: "5",
    name: "Pasta alla Norma",
    description: "Classic Sicilian pasta with eggplant, ricotta salata, San Marzano tomato sauce, and fresh basil.",
    price: "14€",
    category: "Traditional Sicilian Dishes",
    image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&q=80&w=800",
    tags: ["Classic", "Vegetarian"]
  },
  {
    id: "6",
    name: "Pesce Spada alla Griglia",
    description: "Grilled Sicilian swordfish with lemon caper sauce, roasted vegetables, and Sicilian sea salt.",
    price: "24€",
    category: "Seafood",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=800",
    isChefRecommended: true,
    tags: ["Fresh Catch", "Grilled"]
  },
  {
    id: "7",
    name: "Cannoli Siciliani",
    description: "Hand-rolled crispy shells filled with sweet ricotta, pistachios, and dark chocolate chips — made fresh daily.",
    price: "8€",
    category: "Artisan Desserts",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=800",
    tags: ["Handmade", "Classic"]
  },
  {
    id: "8",
    name: "Tiramisù della Casa",
    description: "Our house tiramisù with espresso-soaked ladyfingers, mascarpone cream, and a dusting of Sicilian cocoa.",
    price: "9€",
    category: "Artisan Desserts",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=800",
    tags: ["House Special", "Coffee"]
  },
  {
    id: "9",
    name: "Nero d'Avola Riserva",
    description: "Premium Sicilian red wine with notes of dark cherry, plum, and Mediterranean herbs. Perfect with our gourmet pizzas.",
    price: "32€",
    category: "Wines",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=800",
    tags: ["Sicilian", "Red Wine"]
  }
];

export const REVIEWS = [
  {
    id: "1",
    author: "Marco Rossi",
    rating: 5,
    text: "The best pizza I have ever had! The atmosphere is truly authentic Sicilian. The mushroom-shaped pizza is a work of art.",
    avatar: "https://i.pravatar.cc/150?u=1",
    date: "May 2025"
  },
  {
    id: "2",
    author: "Elena Bianchi",
    rating: 5,
    text: "Exquisite service and world-class ingredients. You can taste the quality in every bite. A must-visit in San Cipirello.",
    avatar: "https://i.pravatar.cc/150?u=2",
    date: "April 2025"
  },
  {
    id: "3",
    author: "James Wilson",
    rating: 5,
    text: "Authentic hospitality. We felt like family. The wine selection perfectly complements the gourmet pizzas.",
    avatar: "https://i.pravatar.cc/150?u=3",
    date: "March 2025"
  }
];

export const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800"
];
