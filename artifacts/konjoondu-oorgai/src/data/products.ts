import mensHealthImg from '@assets/image_1783527669137.png';
import boneStrongImg from '@assets/image_1783527696440.png';
import sugarControlImg from '@assets/image_1783527708060.png';
import womensHealthImg from '@assets/image_1783527721461.png';
import proteinPowderImg from '@assets/image_1783527733719.png';
import mudakkathanImg from '@assets/image_1783527743703.png';
import vallaraiImg from '@assets/image_1783527764156.png';
import moringhamImg from '@assets/image_1783527777406.png';
import pirandaiThuvaiyalImg from '@assets/image_1783527810832.png';
import pirandaiIdlyPodiImg from '@assets/image_1783527823205.png';

export interface ProductSize {
  label: string;
  price: number;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  taste: string;
  bestWith: string;
  spiceLevel: number;
  sizes: ProductSize[];
  image: string;
  color: string;
  tag: string;
  category: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Men's Health Mix",
    description: 'A traditional blend of multi-grains and herbs specially formulated for men. Packed with protein, iron, and natural energy boosters to support strength and vitality.',
    taste: 'Nourishes muscles, boosts energy, improves stamina, and supports overall male wellness with ancient grain wisdom.',
    bestWith: 'Mix 2 tablespoons in 120 ml warm milk or water twice daily. Add country sugar (nattu sakkarai) as desired.',
    spiceLevel: 2,
    sizes: [
      { label: '250g', price: 320 },
    ],
    image: mensHealthImg,
    color: 'bg-pink-500/10 border-pink-500/20',
    tag: 'Health Mix',
    category: 'Health Mix',
  },
  {
    id: 2,
    name: 'Bone Strong Health Mix',
    description: 'A powerful calcium and mineral-rich blend made with traditional grains, millets, and herbs. Formulated to strengthen bones, joints, and connective tissue.',
    taste: 'Supports bone density, relieves joint pain, improves flexibility, and prevents calcium deficiency with natural plant-based nutrients.',
    bestWith: 'Mix 2 tablespoons in 120 ml warm milk or water twice daily. Add honey or country sugar as preferred.',
    spiceLevel: 2,
    sizes: [
      { label: '250g', price: 330 },
    ],
    image: boneStrongImg,
    color: 'bg-blue-500/10 border-blue-500/20',
    tag: 'Health Mix',
    category: 'Health Mix',
  },
  {
    id: 3,
    name: 'Sugar Control Health Mix',
    description: 'A carefully balanced blend of low-glycaemic grains, bitter herbs, and fibre-rich millets to help manage blood sugar levels naturally and sustainably.',
    taste: 'Helps regulate blood sugar, improves insulin sensitivity, reduces sugar cravings, and supports healthy metabolism.',
    bestWith: 'Mix 2 tablespoons in 120 ml warm water or unsweetened milk twice daily. Avoid sugar — add a pinch of cinnamon if needed.',
    spiceLevel: 1,
    sizes: [
      { label: '250g', price: 320 },
    ],
    image: sugarControlImg,
    color: 'bg-yellow-500/10 border-yellow-500/20',
    tag: 'Health Mix',
    category: 'Health Mix',
  },
  {
    id: 4,
    name: "Women's Health Mix",
    description: 'A nourishing blend of iron-rich grains, hormone-balancing herbs, and calcium-dense millets. Crafted to support women\'s wellness through every stage of life.',
    taste: 'Balances hormones, improves iron levels, reduces fatigue, supports skin health, and strengthens bones for women.',
    bestWith: 'Mix 2 tablespoons in 120 ml warm milk or water twice daily. Best taken in the morning on a light stomach.',
    spiceLevel: 2,
    sizes: [
      { label: '250g', price: 320 },
    ],
    image: womensHealthImg,
    color: 'bg-green-500/10 border-green-500/20',
    tag: 'Health Mix',
    category: 'Health Mix',
  },
  {
    id: 5,
    name: 'Protein Powder',
    description: 'A high-protein, plant-based powder made from roasted multi-legumes, grains, and seeds. A natural, additive-free alternative to commercial protein supplements.',
    taste: 'Builds muscle mass, supports recovery, improves strength, and provides sustained energy without any artificial additives.',
    bestWith: 'Mix 2 tablespoons in 200 ml warm water or milk. Best taken 30 minutes after exercise for muscle recovery.',
    spiceLevel: 1,
    sizes: [
      { label: '250g', price: 350 },
    ],
    image: proteinPowderImg,
    color: 'bg-orange-400/10 border-orange-400/20',
    tag: 'Protein',
    category: 'Protein',
  },
  {
    id: 6,
    name: 'Mudakkathan Keerai Powder',
    description: 'Balloon Vine Leaf Powder (முடக்கத்தான் கீரை சாதப்பொடி) — a legendary herbal remedy for arthritis and joint pain. Made from wild-harvested balloon vine leaves and traditional spices.',
    taste: 'Best medicine for arthritis, cures joint pain, improves energy levels, solution for malaria fever, cures cold & cough, reduces tiredness.',
    bestWith: 'Mix with idly, dosa or rice. Add ghee or sesame oil and serve, or cook directly into rice. Net Contents: 250g.',
    spiceLevel: 3,
    sizes: [
      { label: '250g', price: 280 },
    ],
    image: mudakkathanImg,
    color: 'bg-green-700/10 border-green-700/20',
    tag: 'Herbal',
    category: 'Herbal Powder',
  },
  {
    id: 7,
    name: 'Vallarai (Gotu Kola) Powder',
    description: 'Pure Gotu Kola (Centella asiatica) leaf powder — one of the most revered herbs in Siddha and Ayurvedic medicine. Known as the "herb of longevity."',
    taste: 'Enhances memory and concentration, reduces anxiety, promotes wound healing, improves circulation, and supports brain health.',
    bestWith: 'Mix 1 teaspoon in warm water, milk, or buttermilk daily. Can also be added to idly/dosa batter or rice dishes.',
    spiceLevel: 1,
    sizes: [
      { label: '250g', price: 260 },
    ],
    image: vallaraiImg,
    color: 'bg-lime-600/10 border-lime-600/20',
    tag: 'Herbal',
    category: 'Herbal Powder',
  },
  {
    id: 8,
    name: 'Murungai (Moringa) Powder',
    description: 'Pure Moringa leaf powder (முருங்கைக்கீரை தூள்) — nature\'s multivitamin. Rich in vitamins A, C, E, calcium, iron, and all essential amino acids.',
    taste: 'Boosts immunity, fights anaemia, reduces blood pressure, improves lactation in new mothers, and provides dense nutrition.',
    bestWith: 'Mix 1 teaspoon in warm water, soups, or smoothies daily. Can be added to rice, dosa batter, or curries for a nutrition boost.',
    spiceLevel: 1,
    sizes: [
      { label: '250g', price: 260 },
    ],
    image: moringhamImg,
    color: 'bg-emerald-600/10 border-emerald-600/20',
    tag: 'Herbal',
    category: 'Herbal Powder',
  },
  {
    id: 9,
    name: 'Pirandai Thuvaiyal',
    description: 'Veldt Grape (பிரண்டை துவையல்) — a unique South Indian condiment made from the medicinal Pirandai (Cissus quadrangularis) herb. Rich in calcium and bone-healing compounds.',
    taste: 'Strengthens bones, aids digestion, relieves constipation, reduces joint pain, and is an excellent digestive appetiser.',
    bestWith: 'Serve as a chutney with rice, idly, or dosa. Mix with sesame oil for best taste and absorption of nutrients.',
    spiceLevel: 3,
    sizes: [
      { label: '250g', price: 280 },
    ],
    image: pirandaiThuvaiyalImg,
    color: 'bg-amber-600/10 border-amber-600/20',
    tag: 'Condiment',
    category: 'Condiment',
  },
  {
    id: 10,
    name: 'Pirandai Idly Podi',
    description: 'A nutritious, flavourful spice powder made with Pirandai (Veldt Grape), drumstick leaves, and traditional South Indian spices. A healthy upgrade to your regular idly podi.',
    taste: 'Aids digestion, strengthens bones, packed with calcium, and adds a distinctive earthy, nutty flavour to every meal.',
    bestWith: 'Sprinkle on idly, dosa, or upma. Mix with gingelly oil or ghee and serve as a dip. Also great on rice.',
    spiceLevel: 2,
    sizes: [
      { label: '250g', price: 245 },
    ],
    image: pirandaiIdlyPodiImg,
    color: 'bg-teal-600/10 border-teal-600/20',
    tag: 'Podi',
    category: 'Condiment',
  },
];

export const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];
