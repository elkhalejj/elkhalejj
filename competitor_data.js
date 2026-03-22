const COMPETITOR_CARS = [
    {
        id: "c1",
        name: "تويوتا كورولا / هيونداي إلنترا (سيدان)",
        type: "Economy",
        image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=800",
        price: 900,
        engine: "1.6L",
        speed: "180 km/h",
        seats: 5,
        rating: 4.8,
        driverId: "d1"
    },
    {
        id: "c2",
        name: "ميتسوبيشي إكسباندر (SUV)",
        type: "Family",
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=800",
        price: 1100,
        engine: "1.5L",
        speed: "170 km/h",
        seats: 7,
        rating: 4.9,
        driverId: "d1"
    },
    {
        id: "c3",
        name: "تويوتا هاي إيس (فان)",
        type: "Family",
        image: "https://images.unsplash.com/photo-1627454820516-dc767bc41367?q=80&w=800",
        price: 1800,
        engine: "2.5L Diesel",
        speed: "160 km/h",
        seats: 14,
        rating: 4.7,
        driverId: "d1"
    },
    {
        id: "c4",
        name: "أودي A6 (VIP)",
        type: "VIP",
        image: "https://images.unsplash.com/photo-1606159068539-43f36b73468b?q=80&w=800",
        price: "حسب الطلب",
        engine: "2.0L Turbo",
        speed: "250 km/h",
        seats: 5,
        rating: 5.0,
        driverId: "d1"
    },
    {
        id: "c5",
        name: "فولفو S90 (Executive)",
        type: "VIP",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800",
        price: "حسب الطلب",
        engine: "2.0L Hybrid",
        speed: "230 km/h",
        seats: 5,
        rating: 5.0,
        driverId: "d1"
    }
];

const COMPETITOR_DRIVERS = [
    {
        id: "d1",
        name: "كابتن الخليج",
        image: "https://i.pravatar.cc/150?u=elkhalej",
        phone: "010xxxxxxx",
        rating: 5.0
    }
];

if (typeof window !== 'undefined') {
    window.COMPETITOR_CARS = COMPETITOR_CARS;
    window.COMPETITOR_DRIVERS = COMPETITOR_DRIVERS;
}
