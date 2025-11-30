export const bakeries = [
    {
        id: 1,
        name: "SungSimDang",
        location: "Daejeon",
        rating: 4.9,
        reviewCount: 12500,
        growthRate: 15,
        signature: "Fried Soboro, Leek Bread",
        description: "The pride of Daejeon! Famous for its fried soboro.",
        imageUrl: "https://placehold.co/300x200?text=SungSimDang"
    },
    {
        id: 2,
        name: "London Bagel Museum",
        location: "Seoul",
        rating: 4.8,
        reviewCount: 8900,
        growthRate: 120,
        signature: "Potato Cheese Bagel",
        description: "Trendy bagel shop with a British vibe.",
        imageUrl: "https://placehold.co/300x200?text=London+Bagel"
    },
    {
        id: 3,
        name: "Lee Sung Dang",
        location: "Gunsan",
        rating: 4.7,
        reviewCount: 9800,
        growthRate: 5,
        signature: "Red Bean Bread, Vegetable Bread",
        description: "Korea's oldest bakery.",
        imageUrl: "https://placehold.co/300x200?text=Lee+Sung+Dang"
    },
    {
        id: 4,
        name: "Mammoth Bakery",
        location: "Andong",
        rating: 4.6,
        reviewCount: 4500,
        growthRate: 8,
        signature: "Cream Cheese Bread",
        description: "Michelin guide listed bakery.",
        imageUrl: "https://placehold.co/300x200?text=Mammoth"
    },
    {
        id: 5,
        name: "Ops",
        location: "Busan",
        rating: 4.5,
        reviewCount: 6700,
        growthRate: 3,
        signature: "Castella, Cream Puff",
        description: "Famous Busan bakery.",
        imageUrl: "https://placehold.co/300x200?text=Ops"
    }
];

export const rankings = {
    realtime: [
        { id: 1, name: "London Bagel Museum", location: "Seoul", keyword_trend: 95, rating: 4.8, signature: "Potato Cheese Bagel", isHot: true },
        { id: 2, name: "Knotted", location: "Seoul", keyword_trend: 88, rating: 4.6, signature: "Cream Donut", isHot: true },
        { id: 3, name: "SungSimDang", location: "Daejeon", keyword_trend: 85, rating: 4.9, signature: "Fried Soboro", isHot: false },
        { id: 4, name: "Teddy Beurre House", location: "Seoul", keyword_trend: 82, rating: 4.7, signature: "Croissant", isHot: true },
        { id: 5, name: "Gentle Lady Cupcake", location: "Seoul", keyword_trend: 70, rating: 4.5, signature: "Cupcake", isHot: false }
    ],
    daily: [
        { id: 1, name: "SungSimDang", location: "Daejeon", keyword_trend: 90, rating: 4.9, signature: "Fried Soboro", isHot: false },
        { id: 2, name: "London Bagel Museum", location: "Seoul", keyword_trend: 89, rating: 4.8, signature: "Potato Cheese Bagel", isHot: true },
        { id: 3, name: "Onion", location: "Seoul", keyword_trend: 75, rating: 4.4, signature: "Pandoro", isHot: false }
    ],
    weekly: [
        { id: 1, name: "SungSimDang", location: "Daejeon", keyword_trend: 92, rating: 4.9, signature: "Fried Soboro", isHot: false },
        { id: 2, name: "Lee Sung Dang", location: "Gunsan", keyword_trend: 80, rating: 4.7, signature: "Red Bean Bread", isHot: false },
        { id: 3, name: "Mammoth Bakery", location: "Andong", keyword_trend: 78, rating: 4.6, signature: "Cream Cheese Bread", isHot: false }
    ],
    monthly: [
        { id: 1, name: "SungSimDang", location: "Daejeon", keyword_trend: 95, rating: 4.9, signature: "Fried Soboro", isHot: false },
        { id: 2, name: "Lee Sung Dang", location: "Gunsan", keyword_trend: 85, rating: 4.7, signature: "Red Bean Bread", isHot: false },
        { id: 3, name: "Ops", location: "Busan", keyword_trend: 82, rating: 4.5, signature: "Cream Puff", isHot: false }
    ]
};

export const trends = [
    { name: "Salt Bread", growth: 120, volume: 5000 },
    { name: "Bagel", growth: 80, volume: 4500 },
    { name: "Cruffin", growth: 60, volume: 3000 },
    { name: "Scone", growth: 40, volume: 2500 },
    { name: "Cannele", growth: 30, volume: 2000 },
    { name: "Madeleine", growth: 20, volume: 1500 },
    { name: "Financier", growth: 15, volume: 1200 }
];

export const regions = [
    "Seoul", "Gyeonggi", "Incheon", "Gangwon", "Chungbuk", "Chungnam", "Daejeon", "Sejong",
    "Jeonbuk", "Jeonnam", "Gwangju", "Gyeongbuk", "Gyeongnam", "Daegu", "Ulsan", "Busan", "Jeju"
];
