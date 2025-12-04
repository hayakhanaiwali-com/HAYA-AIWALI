import { Laptop } from '../types';

export const laptops: Laptop[] = [
  {
    id: '1',
    name: 'ZenBook Pro Duo',
    brand: 'Asus',
    price: 2400,
    category: 'new',
    specs: { cpu: 'i9-13900H', ram: '32GB', storage: '1TB SSD', screen: '14.5" OLED 120Hz' },
    description: 'Revolutionary dual-screen design for ultimate creative workflow.',
    image: 'https://images.unsplash.com/photo-1593642632823-8f78536788c6?auto=format&fit=crop&q=80&w=800',
    rating: 4.8
  },
  {
    id: '2',
    name: 'MacBook Air M3',
    brand: 'Apple',
    price: 1199,
    category: 'new',
    specs: { cpu: 'M3 Chip', ram: '16GB', storage: '512GB SSD', screen: '13.6" Liquid Retina' },
    description: 'Supercharged by M3. Lean. Mean. M3 machine.',
    image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&q=80&w=800',
    rating: 4.9
  },
  {
    id: '3',
    name: 'ThinkPad X1 Carbon',
    brand: 'Lenovo',
    price: 1800,
    category: 'business',
    specs: { cpu: 'i7-1365U', ram: '32GB', storage: '1TB SSD', screen: '14" 2.8K OLED' },
    description: 'The gold standard for business computing. Ultra-light & durable.',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800',
    rating: 4.7
  },
  {
    id: '4',
    name: 'Dell XPS 15',
    brand: 'Dell',
    price: 2100,
    category: 'useful',
    specs: { cpu: 'i7-13700H', ram: '32GB', storage: '1TB NVMe', screen: '15.6" 3.5K OLED' },
    description: 'High performance creator laptop with stunning infinity edge display.',
    image: 'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?auto=format&fit=crop&q=80&w=800',
    rating: 4.6
  },
  {
    id: '5',
    name: 'ROG Zephyrus G14',
    brand: 'Asus',
    price: 1599,
    category: 'gaming',
    specs: { cpu: 'Ryzen 9 7940HS', ram: '16GB', storage: '1TB SSD', screen: '14" 165Hz Mini-LED' },
    description: 'The world\'s most powerful 14-inch gaming laptop.',
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=800',
    rating: 4.8
  },
  {
    id: '6',
    name: 'HP Spectre x360',
    brand: 'HP',
    price: 1399,
    category: 'useful',
    specs: { cpu: 'i7-1355U', ram: '16GB', storage: '1TB SSD', screen: '13.5" 3K2K OLED' },
    description: 'Flexible 2-in-1 design that adapts to your way of working.',
    image: 'https://images.unsplash.com/photo-1544731612-de7f96afe55f?auto=format&fit=crop&q=80&w=800',
    rating: 4.5
  },
  {
    id: '7',
    name: 'Razer Blade 16',
    brand: 'Razer',
    price: 3200,
    category: 'gaming',
    specs: { cpu: 'i9-13950HX', ram: '32GB', storage: '1TB SSD', screen: '16" Dual Mode Mini-LED' },
    description: 'Desktop grade performance in a sleek aluminum chassis.',
    image: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&q=80&w=800',
    rating: 4.7
  },
  {
    id: '8',
    name: 'Surface Laptop 5',
    brand: 'Microsoft',
    price: 999,
    category: 'useful',
    specs: { cpu: 'i5-1235U', ram: '8GB', storage: '256GB SSD', screen: '13.5" PixelSense' },
    description: 'Sleek, elegant, and quiet. Perfect for students and writers.',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca4?auto=format&fit=crop&q=80&w=800',
    rating: 4.4
  },
  {
    id: '9',
    name: 'Acer Swift Go 14',
    brand: 'Acer',
    price: 799,
    category: 'useful',
    specs: { cpu: 'i5-1335U', ram: '16GB', storage: '512GB SSD', screen: '14" IPS' },
    description: 'Lightweight, affordable, and powerful enough for everyday tasks.',
    image: 'https://images.unsplash.com/photo-1588872657578-139a62617bd7?auto=format&fit=crop&q=80&w=800',
    rating: 4.3
  },
  {
    id: '10',
    name: 'MacBook Pro 16"',
    brand: 'Apple',
    price: 2499,
    category: 'new',
    specs: { cpu: 'M3 Pro', ram: '36GB', storage: '512GB SSD', screen: '16.2" Liquid Retina XDR' },
    description: 'The most advanced Mac laptop ever. For pros who need the best.',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca4?auto=format&fit=crop&q=80&w=800',
    rating: 4.9
  },
  {
    id: '11',
    name: 'Lenovo Yoga 9i',
    brand: 'Lenovo',
    price: 1650,
    category: 'useful',
    specs: { cpu: 'i7-1360P', ram: '16GB', storage: '512GB SSD', screen: '14" 4K OLED' },
    description: 'Versatility meets luxury with a rotating soundbar hinge.',
    image: 'https://images.unsplash.com/photo-1598555776316-e910264020a4?auto=format&fit=crop&q=80&w=800',
    rating: 4.6
  },
  {
    id: '12',
    name: 'Dell Inspiron 15',
    brand: 'Dell',
    price: 649,
    category: 'useful',
    specs: { cpu: 'i5-1235U', ram: '8GB', storage: '512GB SSD', screen: '15.6" FHD' },
    description: 'Reliable everyday performance at an accessible price point.',
    image: 'https://images.unsplash.com/photo-1588872657578-139a62617bd7?auto=format&fit=crop&q=80&w=800',
    rating: 4.2
  }
];