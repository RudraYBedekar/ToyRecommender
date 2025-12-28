import React, { useState } from 'react';
import type { Toy } from '../lib/types';
import { generateToyAdvice } from '../lib/aiService';

interface Props {
    toy: Toy;
    apiKey: string;
}

const ToyCard: React.FC<Props> = ({ toy, apiKey }) => {
    const [advice, setAdvice] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleAskAI = async () => {
        if (advice) return; // Already fetched
        setLoading(true);
        const result = await generateToyAdvice(apiKey, toy, toy.petType);
        setAdvice(result);
        setLoading(false);
    };

    return (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}>
            <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
                <img
                    src={toy.image}
                    alt={toy.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(255,255,255,0.9)', padding: '4px 8px', borderRadius: 'var(--radius-sm)', fontSize: '0.8rem', fontWeight: 600 }}>
                    {toy.category}
                </div>
            </div>

            <div style={{ padding: 'var(--spacing-md)', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: 0 }}>{toy.name}</h3>
                    <span style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '1.1rem' }}>${toy.price}</span>
                </div>

                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem', flex: 1 }}>
                    {toy.description}
                </p>

                {advice && (
                    <div className="fade-in" style={{
                        background: 'var(--bg-secondary)',
                        padding: '0.8rem',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: '0.85rem',
                        marginBottom: '1rem',
                        borderLeft: '3px solid var(--accent)'
                    }}>
                        <strong>🤖 AI Says:</strong> {advice}
                    </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    <span>Ages {toy.ageRange[0]}-{toy.ageRange[1]}</span>
                    <button
                        className="btn btn-secondary"
                        onClick={handleAskAI}
                        disabled={loading}
                        style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                    >
                        {loading ? 'Thinking...' : '✨ Ask AI Why'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ToyCard;
