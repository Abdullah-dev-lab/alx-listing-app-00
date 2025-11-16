interface User {
}

interface PropertyProps {
    name: string;
    address: {
        state: string;
        city: string;
        country: string;
    }
    rating: number;
    category: string[];
    price: number;
    offers: {
        bed: String;
        shower: String;
        occupants: String;
    }
    image: string;
    discount: string;
}