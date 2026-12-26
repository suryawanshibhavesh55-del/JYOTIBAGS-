export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: 'Floral Collection' | 'Personalised Bags' | 'Butterfly Bags' | 'Classic Collection' | 'Canvas Bags' | 'Gift Collection';
  image: string;
  images?: string[]; // Multiple photos/views if available
  description: string;
  isNew?: boolean;
  isPopular?: boolean;
}

export const products: Product[] = [
  {
    id: "butterfly-charm-tote",
    name: "Butterfly Charm Tote",
    price: 400,
    originalPrice: 2250,
    category: "Butterfly Bags",
    image: "/assets/24502.png",
    images: ["/assets/24502.png"],
    description: "The signature JYOTI Butterfly bag. Crafted from premium cream canvas with delicate pink handles and a beautiful embroidered monarch butterfly applique. A perfect blend of handcrafted charm and luxury aesthetic.",
    isNew: true,
    isPopular: true
  },
  {
    id: "floral-garden-bag",
    name: "Floral Garden Bag",
    price: 400,
    originalPrice: 2250,
    category: "Personalised Bags",
    image: "/assets/WhatsApp Image 2026-12-26 at 10.42.24 PM.jpeg",
    images: ["/assets/WhatsApp Image 2026-12-26 at 10.42.24 PM.jpeg"],
    description: "An elegant handcrafted canvas bag featuring intricate embroidered details and durable handles. Ideal for daily elegance and gifting.",
    isNew: true,
    isPopular: true
  },
  {
    id: "bloom-elegance-tote",
    name: "Bloom Elegance Tote",
    price: 400,
    originalPrice: 2250,
    category: "Floral Collection",
    image: "/assets/WhatsApp Image 2026-12-26 at 10.42.25 PM.jpeg",
    images: ["/assets/WhatsApp Image 2026-12-26 at 10.42.25 PM.jpeg"],
    description: "A gorgeous luxury tote crafted from textured canvas with fine handcrafted accents. Vibrant artistry designed for effortless everyday style.",
    isPopular: true
  },
  {
    id: "daisy-dreams-bag",
    name: "Daisy Dreams Bag",
    price: 400,
    originalPrice: 2250,
    category: "Floral Collection",
    image: "/assets/WhatsApp Image 2026-12-26 at 10.42.25 PM (1).jpeg",
    images: ["/assets/WhatsApp Image 2026-12-26 at 10.42.25 PM (1).jpeg"],
    description: "Intricately handcrafted floral design on a premium canvas backdrop. Features sturdy double handles, a top zipper, and spacious interior.",
    isNew: true,
    isPopular: true
  },
  {
    id: "radiant-rosette-bag",
    name: "Radiant Rosette Bag",
    price: 400,
    originalPrice: 2250,
    category: "Floral Collection",
    image: "/assets/WhatsApp Image 2026-12-26 at 10.42.26 PM.jpeg",
    description: "Delicate handcrafted motifs stitched into premium canvas. A timeless addition to any wardrobe, perfect for outings and special occasions."
  },
  {
    id: "vintage-bloom-shopper",
    name: "Vintage Bloom Shopper",
    price: 400,
    originalPrice: 2250,
    category: "Floral Collection",
    image: "/assets/WhatsApp Image 2026-12-26 at 10.42.26 PM (1).jpeg",
    description: "A spacious everyday shopper with elegant vintage floral detailing. Features sturdy straps and a large compartment to hold all your essentials."
  },
  {
    id: "buttercup-canvas-handbag",
    name: "Buttercup Canvas Handbag",
    price: 400,
    originalPrice: 2250,
    category: "Floral Collection",
    image: "/assets/WhatsApp Image 2026-12-26 at 10.42.27 PM.jpeg",
    description: "Structured premium canvas handbag with bright artisanal detailing. Add a cheerful, refined touch to your casual wear."
  },
  {
    id: "sunflower-field-tote",
    name: "Sunflower Field Tote",
    price: 400,
    originalPrice: 2250,
    category: "Floral Collection",
    image: "/assets/WhatsApp Image 2026-12-26 at 10.42.27 PM (1).jpeg",
    description: "Handcrafted canvas tote featuring radiant botanical motifs. Spacious enough for workbooks, a tablet, and daily essentials."
  },
  {
    id: "pastel-peony-carryall",
    name: "Pastel Peony Carryall",
    price: 400,
    originalPrice: 2250,
    category: "Classic Collection",
    image: "/assets/WhatsApp Image 2026-12-26 at 10.42.27 PM (2).jpeg",
    description: "Soft pastel palette on structured organic canvas, combining understated sophistication with practical everyday utility."
  },
  {
    id: "lavender-breeze-bag",
    name: "Lavender Breeze Bag",
    price: 400,
    originalPrice: 2250,
    category: "Classic Collection",
    image: "/assets/WhatsApp Image 2026-12-26 at 10.42.28 PM.jpeg",
    description: "Graceful handcrafted bag with clean tailoring and reinforced handles, ideal for college, office, and weekend brunches."
  },
  {
    id: "monogram-custom-tote",
    name: "Monogram Custom Tote",
    price: 400,
    originalPrice: 2250,
    category: "Personalised Bags",
    image: "/assets/WhatsApp Image 2026-12-26 at 10.42.28 PM (1).jpeg",
    description: "Custom-crafted personalised canvas tote designed to showcase your name or initials with timeless elegance.",
    isPopular: true
  },
  {
    id: "signature-script-bag",
    name: "Signature Script Bag",
    price: 400,
    originalPrice: 2250,
    category: "Personalised Bags",
    image: "/assets/WhatsApp Image 2026-12-26 at 10.42.29 PM.jpeg",
    description: "Bespoke personalised canvas bag featuring custom lettering and premium border trims. A thoughtful gift or personal staple."
  },
  {
    id: "custom-name-elegance",
    name: "Custom Name Elegance",
    price: 400,
    originalPrice: 2250,
    category: "Personalised Bags",
    image: "/assets/WhatsApp Image 2026-12-26 at 10.42.29 PM (1).jpeg",
    description: "Tailored to order with your chosen name, crafted on heavy-duty natural canvas with contrasting straps."
  },
  {
    id: "bridal-keepsake-tote",
    name: "Bridal Keepsake Tote",
    price: 400,
    originalPrice: 2250,
    category: "Gift Collection",
    image: "/assets/WhatsApp Image 2026-12-26 at 10.42.30 PM.jpeg",
    description: "An exquisite keepsake tote designed for weddings, bridesmaids, and special celebrations. Durable, stylish, and memorable."
  },
  {
    id: "festive-gift-hamper-bag",
    name: "Festive Gift Bag",
    price: 400,
    originalPrice: 2250,
    category: "Gift Collection",
    image: "/assets/WhatsApp Image 2026-12-26 at 10.42.31 PM.jpeg",
    description: "Elegantly finished handcrafted bag, ready for festive gifting, return favors, and celebratory occasions."
  },
  {
    id: "pearl-blossom-tote",
    name: "Pearl Blossom Tote",
    price: 400,
    originalPrice: 2250,
    category: "Gift Collection",
    image: "/assets/WhatsApp Image 2026-12-26 at 10.42.31 PM (1).jpeg",
    description: "Refined handcrafted tote with delicate accents and a roomy interior, crafted to make every gift feel truly special."
  },
  {
    id: "crimson-charm-bag",
    name: "Crimson Charm Bag",
    price: 400,
    originalPrice: 2250,
    category: "Classic Collection",
    image: "/assets/WhatsApp Image 2026-12-26 at 10.42.31 PM (2).jpeg",
    description: "Rich tones paired with structured canvas craftsmanship, bringing effortless poise to both ethnic and western outfits."
  },
  {
    id: "ivory-heritage-tote",
    name: "Ivory Heritage Tote",
    price: 400,
    originalPrice: 2250,
    category: "Canvas Bags",
    image: "/assets/WhatsApp Image 2026-12-26 at 10.42.32 PM.jpeg",
    description: "Classic ivory organic canvas tote with reinforced stitching and comfortable shoulder straps for all-day carry."
  },
  {
    id: "atelier-day-tote",
    name: "Atelier Day Tote",
    price: 400,
    originalPrice: 2250,
    category: "Canvas Bags",
    image: "/assets/WhatsApp Image 2026-12-26 at 10.42.32 PM (1).jpeg",
    description: "Minimalist yet striking daily canvas tote, built with thick natural fabric and precision finishing."
  },
  {
    id: "rosewood-canvas-carry",
    name: "Rosewood Canvas Carry",
    price: 400,
    originalPrice: 2250,
    category: "Canvas Bags",
    image: "/assets/WhatsApp Image 2026-12-26 at 10.42.32 PM (2).jpeg",
    description: "Warm rosewood-trimmed canvas carryall featuring spacious compartments and durable everyday construction."
  },
  {
    id: "monarch-meadow-bag",
    name: "Monarch Meadow Bag",
    price: 400,
    originalPrice: 2250,
    category: "Butterfly Bags",
    image: "/assets/WhatsApp Image 2026-12-26 at 10.42.33 PM.jpeg",
    description: "Whimsical butterfly-inspired handcrafted bag with fine detailing and a soft, structured silhouette."
  },
  {
    id: "flutter-elegance-tote",
    name: "Flutter Elegance Tote",
    price: 400,
    originalPrice: 2250,
    category: "Butterfly Bags",
    image: "/assets/WhatsApp Image 2026-12-26 at 10.42.33 PM (1).jpeg",
    description: "Graceful everyday tote accented with artisan detailing, blending playful charm with boutique luxury."
  },
  {
    id: "azure-breeze-handbag",
    name: "Azure Breeze Handbag",
    price: 400,
    originalPrice: 2250,
    category: "Canvas Bags",
    image: "/assets/9800.jpg.jpeg",
    description: "Fresh and breezy canvas handbag crafted for effortless daily styling and travel."
  },
  {
    id: "emerald-leaf-tote",
    name: "Emerald Leaf Tote",
    price: 400,
    originalPrice: 2250,
    category: "Canvas Bags",
    image: "/assets/9801.jpg.jpeg",
    description: "Earthy and refined organic canvas tote with durable straps and generous storage."
  },
  {
    id: "velvet-rose-carryall",
    name: "Velvet Rose Carryall",
    price: 400,
    originalPrice: 2250,
    category: "Classic Collection",
    image: "/assets/9802.jpg.jpeg",
    description: "Romantic rose-toned details on a sturdy, structured carryall built for daily elegance."
  },
  {
    id: "golden-hour-tote",
    name: "Golden Hour Tote",
    price: 400,
    originalPrice: 2250,
    category: "Classic Collection",
    image: "/assets/9803.jpg.jpeg",
    description: "Warm, luminous accents on natural canvas, designed to complement both daytime and evening looks."
  },
  {
    id: "silk-petal-bag",
    name: "Silk Petal Bag",
    price: 400,
    originalPrice: 2250,
    category: "Personalised Bags",
    image: "/assets/9804.jpg.jpeg",
    description: "Customisable canvas handbag with delicate petal-inspired finishing and comfortable handles."
  },
  {
    id: "lotus-grace-tote",
    name: "Lotus Grace Tote",
    price: 400,
    originalPrice: 2250,
    category: "Personalised Bags",
    image: "/assets/9805.jpg.jpeg",
    description: "Serene handcrafted tote offering custom name personalization and timeless artisanal appeal."
  },
  {
    id: "amber-bloom-handbag",
    name: "Amber Bloom Handbag",
    price: 400,
    originalPrice: 2250,
    category: "Butterfly Bags",
    image: "/assets/9806.jpg.jpeg",
    description: "Vibrant handcrafted handbag with rich warm tones and sturdy boutique-grade stitching."
  },
  {
    id: "orchid-whisper-tote",
    name: "Orchid Whisper Tote",
    price: 400,
    originalPrice: 2250,
    category: "Butterfly Bags",
    image: "/assets/9807.jpg.jpeg",
    description: "Chic handcrafted tote featuring refined detailing and an effortlessly spacious interior."
  },
  {
    id: "coral-meadow-bag",
    name: "Coral Meadow Bag",
    price: 400,
    originalPrice: 2250,
    category: "Butterfly Bags",
    image: "/assets/9810.jpg.jpeg",
    description: "Playful coral accents paired with premium canvas for a standout everyday statement."
  },
  {
    id: "champagne-elegance-bag",
    name: "Champagne Elegance Bag",
    price: 400,
    originalPrice: 2250,
    category: "Classic Collection",
    image: "/assets/9813.jpg.jpeg",
    description: "Neutral champagne-toned canvas bag designed for polished workdays and festive gatherings."
  },
  {
    id: "pearl-minimal-tote",
    name: "Pearl Minimal Tote",
    price: 400,
    originalPrice: 2250,
    category: "Canvas Bags",
    image: "/assets/9816.jpg.jpeg",
    description: "Clean-lined canvas tote with subtle artisan touches, ideal for everyday essentials."
  },
  {
    id: "boutique-gift-tote",
    name: "Boutique Gift Tote",
    price: 400,
    originalPrice: 2250,
    category: "Gift Collection",
    image: "/assets/9817.jpg.jpeg",
    description: "Thoughtfully crafted gift tote with luxury finishing, perfect for birthdays and celebrations."
  },
  {
    id: "royal-festive-bag",
    name: "Royal Festive Bag",
    price: 400,
    originalPrice: 2250,
    category: "Gift Collection",
    image: "/assets/9820.jpg.jpeg",
    description: "Celebrate special moments with this richly detailed handcrafted bag from JYOTI Bags Collection."
  },
  {
    id: "artisan-signature-tote",
    name: "Artisan Signature Tote",
    price: 400,
    originalPrice: 2250,
    category: "Gift Collection",
    image: "/assets/9821.jpg.jpeg",
    description: "Signature handcrafted tote combining heavy-duty canvas durability with timeless boutique charm."
  }
];
