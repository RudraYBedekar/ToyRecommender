import React from 'react';

const Hero: React.FC = () => {
    return (
        <div style={{
            textAlign: 'center',
            padding: 'var(--spacing-xl) var(--spacing-md)',
            background: 'linear-gradient(to bottom, white, var(--background))'
        }}>
            <div className="container">
                <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <span style={{
                        background: 'var(--primary)',
                        color: 'white',
                        padding: '4px 12px',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        marginBottom: 'var(--spacing-sm)',
                        display: 'inline-block'
                    }}>
                        For Cats & Dogs
                    </span>
                    <h1 className="fade-in" style={{ marginBottom: 'var(--spacing-md)' }}>
                        Spoil Your Pet <br />
                        <span style={{ color: 'var(--primary)' }}>With The Perfect Toy</span>
                    </h1>
                    <p className="fade-in" style={{
                        fontSize: '1.25rem',
                        color: 'var(--text-muted)',
                        maxWidth: '600px',
                        margin: '0 auto',
                        animationDelay: '0.2s'
                    }}>
                        Whether they are a tough chewer or a finicky feline, we have the best picks for them.
                    </p>
                </div>

                <div className="fade-in" style={{ animationDelay: '0.4s' }}>
                    <button
                        className="btn btn-primary"
                        style={{ padding: '1rem 2.5rem', fontSize: '1.125rem' }}
                        onClick={() => document.getElementById('form-section')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        Start Sniffing 👃
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Hero;
