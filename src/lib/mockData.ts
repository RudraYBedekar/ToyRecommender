import type { Toy } from './types';

export const mockToys: Toy[] = [
    // DOG TOYS
    {
        id: 'd1',
        name: "Tough Chewer Bone",
        price: 14.99,
        ageRange: [1, 15],
        category: "Chew",
        image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=600",
        description: "Indestructible rubber bone for aggressive chewers.",
        tags: ["chewing", "durable", "boredom"],
        petType: 'dog'
    },
    {
        id: 'd2',
        name: "Interactive Treat Ball",
        price: 19.99,
        ageRange: [0, 15],
        category: "Puzzle",
        image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=600",
        description: "Keeps your dog busy while rewarding them with treats.",
        tags: ["training", "smart", "food"],
        petType: 'dog'
    },
    {
        id: 'd3',
        name: "Classic Tennis Ball Launcher",
        price: 24.50,
        ageRange: [1, 10],
        category: "Fetch",
        image: "https://images.unsplash.com/photo-1615266895738-11f1371cd7e5?auto=format&fit=crop&q=80&w=600",
        description: "Launch tennis balls further with less effort. Great for active dogs.",
        tags: ["fetch", "outdoor", "active"],
        petType: 'dog'
    },
    {
        id: 'd4',
        name: "Squeaky Plush Squirrel",
        price: 9.99,
        ageRange: [0, 15],
        category: "Plush",
        image: "https://images.unsplash.com/photo-1535930749574-1399327ce78f?auto=format&fit=crop&q=80&w=600",
        description: "Soft and squeaky, perfect for indoor play and cuddling.",
        tags: ["snuggling", "squeaky", "comfort"],
        petType: 'dog'
    },

    // CAT TOYS
    {
        id: 'c1',
        name: "Feather Wand Teaser",
        price: 8.99,
        ageRange: [0, 15],
        category: "Chase",
        image: "https://images.unsplash.com/photo-1513245543132-31f507417b26?auto=format&fit=crop&q=80&w=600",
        description: "Trigger your cat's hunting instincts with this fluttering feather wand.",
        tags: ["hunting", "active", "interactive"],
        petType: 'cat'
    },
    {
        id: 'c2',
        name: "Catnip Mouse Trio",
        price: 6.99,
        ageRange: [0, 15],
        category: "Plush",
        image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&q=80&w=600",
        description: "Infused with premium organic catnip.",
        tags: ["catnip", "solo", "scent"],
        petType: 'cat'
    },
    {
        id: 'c3',
        name: "Laser Pointer Automator",
        price: 29.99,
        ageRange: [1, 12],
        category: "Chase",
        image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=600",
        description: "Automatic laser patterns to keep your cat moving.",
        tags: ["laser", "tech", "active"],
        petType: 'cat'
    },
    {
        id: 'c4',
        name: "Cardboard Scratcher Lounge",
        price: 35.00,
        ageRange: [0, 20],
        category: "Scratcher",
        image: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&q=80&w=600",
        description: "Save your furniture! A stylish place to scratch and rest.",
        tags: ["scratching", "furniture", "comfort"],
        petType: 'cat'
    },

    // OTHER PET TOYS
    {
        id: 'o1',
        name: "Hamster Exercise Wheel",
        price: 12.99,
        ageRange: [0, 5],
        category: "Active",
        image: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&q=80&w=600",
        description: "Silent spinner wheel for hamsters and mice.",
        tags: ["running", "small pet", "exercise"],
        petType: 'other'
    },
    {
        id: 'o2',
        name: "Bird Swing & Bell",
        price: 8.50,
        ageRange: [0, 50],
        category: "Perch",
        image: "https://images.unsplash.com/photo-1552728089-57bdde30ebd1?auto=format&fit=crop&q=80&w=600",
        description: "Colorful swing with a pleasant bell for parakeets and cockatiels.",
        tags: ["bird", "music", "swing"],
        petType: 'other'
    },
    {
        id: 'o3',
        name: "Rabbit Chew Sticks",
        price: 5.99,
        ageRange: [0, 10],
        category: "Chew",
        image: "https://plus.unsplash.com/premium_photo-1664302152998-175513d7ce7e?auto=format&fit=crop&q=80&w=600",
        description: "Natural organic apple wood sticks for dental health.",
        tags: ["rabbit", "chew", "natural"],
        petType: 'other'
    }
];
