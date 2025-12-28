export type PetType = 'dog' | 'cat' | 'other';

export interface Toy {
    id: string;
    name: string;
    price: number;
    ageRange: [number, number]; // min, max
    category: string;
    image: string;
    description: string;
    tags: string[];
    petType: PetType;
}

export interface RecommendationParams {
    age: number;
    budget: number;
    interests: string[];
    petType: PetType;
}
