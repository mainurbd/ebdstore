import { ProductInfo } from './types';

export const productData: ProductInfo = {
  id: 'prod-001',
  title: 'Premium Smartwatch - Series 8 (2024 Edition)',
  brand: 'TechTonic',
  category: 'Electronics / Wearables',
  inStock: true,
  regularPrice: 4500,
  salePrice: 2490,
  images: [
    'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&q=80&w=800',
  ],
  description: 'Experience the next generation of wearable technology. The Series 8 smart watch comes with edge-to-edge display, all-day battery life, and advanced health tracking metrics. Perfect for fitness enthusiasts and busy professionals.',
  features: [
    '1.9" AMOLED Always-On Display',
    'Heart Rate & Blood Oxygen Monitor',
    'IP68 Water and Dust Resistant',
    'Bluetooth Calling Support',
    'Up to 7 Days Battery Life'
  ],
  specifications: {
    'Display': '1.9 inch AMOLED',
    'Battery': '380mAh (7 Days)',
    'Compatibility': 'Android 5.0+ / iOS 10.0+',
    'Water Resistance': 'IP68',
    'Warranty': '1 Year Official'
  },
  faqs: [
    {
      question: 'Is it waterproof?',
      answer: 'Yes, it has an IP68 rating, meaning it is safe against dust and water immersion up to 1.5 meters for 30 minutes.'
    },
    {
      question: 'Can I make calls with this watch?',
      answer: 'Yes, it supports Bluetooth calling. You can make and receive calls directly from the watch when connected to your smartphone.'
    },
    {
      question: 'Does it support Bangla font?',
      answer: 'Yes, all incoming notifications and messages fully support Bengali characters.'
    }
  ]
};
