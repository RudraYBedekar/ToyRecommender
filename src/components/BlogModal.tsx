import React from 'react';

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

const BlogModal: React.FC<Props> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
            backdropFilter: 'blur(4px)'
        }} onClick={onClose}>
            <div style={{
                background: 'white',
                width: '90%',
                maxWidth: '700px',
                maxHeight: '90vh',
                borderRadius: 'var(--radius-lg)',
                overflowY: 'auto',
                position: 'relative',
                boxShadow: 'var(--shadow-xl)'
            }} onClick={e => e.stopPropagation()}>

                <button
                    onClick={onClose}
                    style={{
                        position: 'absolute',
                        top: '1rem',
                        right: '1rem',
                        background: 'transparent',
                        border: 'none',
                        fontSize: '1.5rem',
                        cursor: 'pointer',
                        color: 'var(--text-muted)'
                    }}
                >
                    &times;
                </button>

                <div style={{ padding: '0' }}>
                    <img
                        src="https://images.unsplash.com/photo-1506995252817-578d3810f639?auto=format&fit=crop&q=80&w=1200"
                        alt="Happy shelter dog"
                        style={{ width: '100%', height: '250px', objectFit: 'cover' }}
                    />
                    <div style={{ padding: '2rem' }}>
                        <h2 style={{
                            fontSize: '2rem',
                            marginBottom: '1rem',
                            color: 'var(--primary)',
                            backgroundImage: 'linear-gradient(to right, var(--primary), var(--secondary))',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}>Why You Should Adopt, Not Shop</h2>

                        <div style={{ color: 'var(--text-main)', lineHeight: '1.6' }}>
                            <p style={{ marginBottom: '1rem' }}>
                                Every year, millions of curious, loving, and playful animals enter shelters waiting for a forever home. By adopting, you're not just getting a new best friend—you're saving a life.
                            </p>

                            <h3 style={{ fontSize: '1.2rem', marginTop: '1.5rem', marginBottom: '0.5rem', color: '#2d3748' }}>❤️ You Save a Life</h3>
                            <p>When you adopt, you give a second chance to an animal that might have been lost, abandoned, or surrendered. You open up a spot in the shelter for another animal in need.</p>

                            <h3 style={{ fontSize: '1.2rem', marginTop: '1.5rem', marginBottom: '0.5rem', color: '#2d3748' }}>🧠 Many are Already Trained</h3>
                            <p>Many shelter animals are already house-trained and know basic commands. Foster families often work with them, making the transition to your home smoother.</p>

                            <h3 style={{ fontSize: '1.2rem', marginTop: '1.5rem', marginBottom: '0.5rem', color: '#2d3748' }}>🛡️ Better Health & Personality</h3>
                            <p>Shelter staff work hard to screen animals for specific behaviors and health issues. You get a clear picture of the pet's personality, ensuring a perfect match for your lifestyle.</p>

                            <div style={{
                                marginTop: '2rem',
                                padding: '1.5rem',
                                background: 'var(--bg-secondary)',
                                borderRadius: 'var(--radius-md)',
                                borderLeft: '4px solid var(--accent)',
                                fontStyle: 'italic'
                            }}>
                                "Saving one dog will not change the world, but surely for that one dog, the world will change forever."
                            </div>
                        </div>

                        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                            <button className="btn btn-primary" onClick={onClose}>Find Toys for My Rescued Pet!</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BlogModal;
