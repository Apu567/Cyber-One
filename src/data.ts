import { Service, Feature } from './types';

export const features: Feature[] = [
  {
    title: "Best Quality",
    description: "We ensure the highest quality with attention to every detail.",
    icon: "Award",
    color: "text-orange-500 bg-orange-50 border-orange-200"
  },
  {
    title: "Fast Delivery",
    description: "Quick turnaround time to meet your urgency.",
    icon: "Clock",
    color: "text-blue-500 bg-blue-50 border-blue-200"
  },
  {
    title: "Secure Service",
    description: "Your images are 100% safe with us.",
    icon: "ShieldCheck",
    color: "text-indigo-500 bg-indigo-50 border-indigo-200"
  },
  {
    title: "24/7 Support",
    description: "Our support team is always here to help you.",
    icon: "Headphones",
    color: "text-emerald-500 bg-emerald-50 border-emerald-200"
  }
];

export const services: Service[] = [
  {
    id: "image-masking",
    name: "Image Masking Services",
    iconName: "Image",
    basePrice: "30¢",
    delivery: "5000+",
    discount: "40%",
    beforeImage: "/src/assets/images/ring_before_1782066550327.jpg",
    afterImage: "/src/assets/images/ring_after_1782066567761.jpg",
    details: [
      { label: "Basic Image Masking", price: "$0.45", afterLabel: "Simple Masking" },
      { label: "Complex Image Masking", price: "$0.79", afterLabel: "Complex Masking" },
      { label: "Alpha Channel Masking", price: "$1.29", afterLabel: "Hair Masking" },
      { label: "Fine Hair Masking", price: "$1.79", afterLabel: "Multiple Objects Masking" },
      { label: "Transparent Background", price: "$0.35", afterLabel: "Extra Small Object Masking" }
    ]
  },
  {
    id: "background-removal",
    name: "Background Removal Services",
    iconName: "Layers",
    basePrice: "25¢",
    delivery: "5000+",
    discount: "40%",
    beforeImage: "/src/assets/images/chair_before_1782066586958.jpg",
    afterImage: "/src/assets/images/chair_after_1782066604270.jpg",
    details: [
      { label: "Simple Background Removal", price: "$0.39", afterLabel: "Simple Background" },
      { label: "Complex Background Removal", price: "$0.69", afterLabel: "Complex Background" },
      { label: "Transparent Background", price: "$1.19", afterLabel: "Hair & Fur Removal" },
      { label: "White Background", price: "$0.29", afterLabel: "White Background" },
      { label: "Custom Background", price: "$0.49", afterLabel: "Custom Background" }
    ]
  },
  {
    id: "photo-retouching",
    name: "Photo Retouching Services",
    iconName: "Sparkles",
    basePrice: "35¢",
    delivery: "5000+",
    discount: "40%",
    beforeImage: "/src/assets/images/car_before_1782066623578.jpg",
    afterImage: "/src/assets/images/car_after_1782066638454.jpg",
    details: [
      { label: "Basic Retouching", price: "$0.49", afterLabel: "Basic Retouching" },
      { label: "Advance Retouching", price: "$1.09", afterLabel: "Advance Retouching" },
      { label: "Color Correction", price: "$1.29", afterLabel: "Color Correction" },
      { label: "Exposure Adjustment", price: "$0.39", afterLabel: "Exposure Adjustment" },
      { label: "Image Enhancement", price: "$0.49", afterLabel: "Image Enhancement" }
    ]
  },
  {
    id: "beauty-retouching",
    name: "Beauty Retouching Services",
    iconName: "Smile",
    basePrice: "60¢",
    delivery: "3000+",
    discount: "40%",
    beforeImage: "/src/assets/images/model_before_1782066657168.jpg",
    afterImage: "/src/assets/images/model_after_1782066674213.jpg",
    details: [
      { label: "Skin Retouching", price: "$0.89", afterLabel: "Skin Retouching" },
      { label: "Blemish Removal", price: "$1.29", afterLabel: "Blemish Removal" },
      { label: "Wrinkle Removal", price: "$1.49", afterLabel: "Wrinkle Removal" },
      { label: "Makeup Enhancement", price: "$1.79", afterLabel: "Makeup Enhancement" },
      { label: "Hair Retouching", price: "$0.99", afterLabel: "Hair Retouching" }
    ]
  },
  {
    id: "ghost-mannequin",
    name: "Ghost Mannequin Services",
    iconName: "UserCheck",
    basePrice: "45¢",
    delivery: "3000+",
    discount: "40%",
    beforeImage: "/src/assets/images/mannequin_before_1782066692263.jpg",
    afterImage: "/src/assets/images/mannequin_after_1782066710598.jpg",
    details: [
      { label: "Neck Joint", price: "$0.69", afterLabel: "Neck Joint" },
      { label: "Sleeve Joint", price: "$0.89", afterLabel: "Sleeve Joint" },
      { label: "Bottom Joint", price: "$1.19", afterLabel: "Bottom Joint" },
      { label: "3D Ghost Mannequin", price: "$1.49", afterLabel: "3D Ghost Mannequin" },
      { label: "All Type of Apparel", price: "$0.99", afterLabel: "All Type of Apparel" }
    ]
  },
  {
    id: "real-estate",
    name: "Real Estate Photo Editing",
    iconName: "Home",
    basePrice: "50¢",
    delivery: "2000+",
    discount: "40%",
    beforeImage: "/src/assets/images/room_before_1782066728385.jpg",
    afterImage: "/src/assets/images/room_after_1782066746498.jpg",
    details: [
      { label: "Color Correction", price: "$0.79", afterLabel: "Color Correction" },
      { label: "Exposure Correction", price: "$0.99", afterLabel: "Exposure Correction" },
      { label: "Window Masking", price: "$1.49", afterLabel: "Window Masking" },
      { label: "Object Removal", price: "$0.89", afterLabel: "Object Removal" },
      { label: "Image Enhancement", price: "$0.69", afterLabel: "Image Enhancement" }
    ]
  }
];
