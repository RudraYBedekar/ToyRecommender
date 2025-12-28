import React, { useState, useEffect } from 'react';
import type { RecommendationParams, PetType } from '../lib/types';

interface Props {
    onSubmit: (params: RecommendationParams) => void;
}

const DOG_INTERESTS = ["Chewing", "Fetch", "Snuggling", "Training", "Puzzle", "Swimming"];
const CAT_INTERESTS = ["Chase", "Scratching", "Catnip", "Hiding", "Climbing", "Bird Watching"];
const OTHER_INTERESTS = ["Running", "Climbing", "Chew", "Music", "Foraging", "Hiding"];

const RecommendationForm: React.FC<Props> = ({ onSubmit }) => {
    const [petType, setPetType] = useState<PetType>('dog');
    const [age, setAge] = useState<number | ''>('');
    const [budget, setBudget] = useState<number | ''>('');
    const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
    const [errors, setErrors] = useState<string[]>([]);

    // Reset interests when pet type changes
    useEffect(() => {
        setSelectedInterests([]);
    }, [petType]);

    const toggleInterest = (interest: string) => {
        setSelectedInterests(prev =>
            prev.includes(interest)
                ? prev.filter(i => i !== interest)
                : [...prev, interest]
        );
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newErrors = [];
        if (age === '') newErrors.push("Please enter an age.");
        if (budget === '') newErrors.push("Please enter a budget.");

        if (newErrors.length > 0) {
            setErrors(newErrors);
            return;
        }

        setErrors([]);
        onSubmit({
            age: Number(age),
            budget: Number(budget),
            interests: selectedInterests,
            petType
        });
    };

    const currentInterests = petType === 'dog' ? DOG_INTERESTS : (petType === 'cat' ? CAT_INTERESTS : OTHER_INTERESTS);

    return (
        <div className="card fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: 'var(--spacing-lg)', animationDelay: '0.6s' }}>
            <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-md)' }}>
                <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Tell us about your furry friend</h2>
                <p style={{ color: 'var(--text-muted)' }}>We'll find the perfect toy for them.</p>
            </div>

            <form onSubmit={handleSubmit}>

                <div style={{ marginBottom: 'var(--spacing-md)', textAlign: 'center' }}>
                    <label style={{ display: 'block', marginBottom: 'var(--spacing-sm)', fontWeight: 600 }}>I have a...</label>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                        <button
                            type="button"
                            className={petType === 'dog' ? 'btn btn-primary' : 'btn btn-secondary'}
                            onClick={() => setPetType('dog')}
                            style={{ minWidth: '100px' }}
                        >
                            🐶 Dog
                        </button>
                        <button
                            type="button"
                            className={petType === 'cat' ? 'btn btn-primary' : 'btn btn-secondary'}
                            onClick={() => setPetType('cat')}
                            style={{ minWidth: '100px' }}
                        >
                            🐱 Cat
                        </button>
                        <button
                            type="button"
                            className={petType === 'other' ? 'btn btn-primary' : 'btn btn-secondary'}
                            onClick={() => setPetType('other')}
                            style={{ minWidth: '100px' }}
                        >
                            🐰 Other
                        </button>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-md)' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontWeight: 600 }}>
                            {petType === 'dog' ? 'Dog' : (petType === 'cat' ? 'Cat' : 'Pet')}'s Age (Years)
                        </label>
                        <input
                            type="number"
                            className="input-field"
                            placeholder="e.g. 2"
                            min="0"
                            max="25"
                            value={age}
                            onChange={(e) => setAge(e.target.value ? Number(e.target.value) : '')}
                        />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontWeight: 600 }}>Max Budget ($)</label>
                        <input
                            type="number"
                            className="input-field"
                            placeholder="e.g. 50"
                            min="0"
                            value={budget}
                            onChange={(e) => setBudget(e.target.value ? Number(e.target.value) : '')}
                        />
                    </div>
                </div>

                <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <label style={{ display: 'block', marginBottom: 'var(--spacing-sm)', fontWeight: 600 }}>What do they love? (Select all)</label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                        {currentInterests.map(interest => (
                            <button
                                key={interest}
                                type="button"
                                onClick={() => toggleInterest(interest)}
                                style={{
                                    padding: '0.5rem 1rem',
                                    borderRadius: 'var(--radius-full)',
                                    border: '1px solid',
                                    borderColor: selectedInterests.includes(interest) ? 'var(--primary)' : 'var(--border)',
                                    background: selectedInterests.includes(interest) ? 'var(--primary)' : 'transparent',
                                    color: selectedInterests.includes(interest) ? 'white' : 'var(--text-main)',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s'
                                }}
                            >
                                {interest}
                            </button>
                        ))}
                    </div>
                </div>

                {errors.length > 0 && (
                    <div style={{ background: '#fef2f2', color: '#ef4444', padding: '1rem', borderRadius: 'var(--radius-sm)', marginBottom: 'var(--spacing-md)' }}>
                        {errors.map(err => <p key={err}>• {err}</p>)}
                    </div>
                )}

                <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem' }}>
                    Fetch Recommendations! 🐾
                </button>
            </form>
        </div>
    );
};

export default RecommendationForm;
