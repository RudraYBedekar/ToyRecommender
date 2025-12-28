import type { Toy, RecommendationParams } from './types';
import { mockToys } from './mockData';

export const getRecommendations = (params: RecommendationParams): Toy[] => {
    return mockToys.filter(toy => {
        // 0. Pet Type check (Critical First Filter)
        if (toy.petType !== params.petType) return false;

        // 1. Age check
        const isAgeAppropriate = params.age >= toy.ageRange[0] && params.age <= toy.ageRange[1];

        // 2. Budget check (loose check, allow slightly over)
        const withinBudget = toy.price <= params.budget;

        // 3. Interest match
        const hasInterestMatch = params.interests.length === 0 ||
            params.interests.some(interest =>
                toy.category.toLowerCase().includes(interest.toLowerCase()) ||
                toy.tags.some(tag => tag.toLowerCase().includes(interest.toLowerCase()))
            );

        return isAgeAppropriate && withinBudget && hasInterestMatch;
    });
};

export * from './types';
