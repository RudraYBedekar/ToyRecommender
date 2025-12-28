import { useState } from 'react';
import Hero from './components/Hero';
import RecommendationForm from './components/RecommendationForm';
import ToyCard from './components/ToyCard';
import WalkingPet from './components/WalkingPet';
import Chatbot from './components/Chatbot';
import BlogModal from './components/BlogModal';
import { getRecommendations } from './lib/recommendationLogic';
import type { RecommendationParams, Toy } from './lib/types';

function App() {
  const [recommendations, setRecommendations] = useState<Toy[] | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [isBlogOpen, setIsBlogOpen] = useState(false);
  // apiKey removed - now uses env vars

  const handleGetRecommendations = (params: RecommendationParams) => {
    const results = getRecommendations(params);
    setRecommendations(results);
    setShowResults(true);
    // Smooth scroll to results
    setTimeout(() => {
      document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleReset = () => {
    setShowResults(false);
    setRecommendations(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      <nav style={{
        padding: 'var(--spacing-md) 0',
        position: 'sticky',
        top: 0,
        background: 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(10px)',
        zIndex: 100,
        borderBottom: '1px solid var(--border)',
        width: '100%'
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{
            background: 'linear-gradient(to right, var(--primary), var(--secondary))',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
            WebkitTextFillColor: 'transparent',
            fontWeight: 800,
            cursor: 'pointer'
          }} onClick={handleReset}>PetToyFinder</h3>

          <div style={{ display: 'flex', gap: 'var(--spacing-md)', fontSize: '1rem', fontWeight: 600, color: 'var(--text-main)' }}>
            <span style={{ cursor: 'pointer' }} onClick={handleReset}>Home</span>
            <span style={{ cursor: 'pointer' }}>About</span>
            <span style={{ cursor: 'pointer' }} onClick={() => setIsBlogOpen(true)}>Blog</span>
            <span style={{ cursor: 'pointer' }}>Contact</span>
          </div>
        </div>
      </nav>

      <main>
        {!showResults ? (
          <>
            <Hero />
            <div id="form-section" className="container" style={{ paddingBottom: 'var(--spacing-xl)' }}>
              <RecommendationForm onSubmit={handleGetRecommendations} />
            </div>
          </>
        ) : (
          <div id="results-section" className="container fade-in" style={{ padding: 'var(--spacing-xl) var(--spacing-md)' }}>
            <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-lg)' }}>
              <h2 style={{ marginBottom: 'var(--spacing-sm)' }}>Paw-some matches found!</h2>
              <button className="btn btn-secondary" onClick={handleReset}>Start Over</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'var(--spacing-md)' }}>
              {recommendations && recommendations.map(toy => (
                <ToyCard key={toy.id} toy={toy} apiKey="" />
              ))}
              {recommendations?.length === 0 && (
                <p style={{ textAlign: 'center', gridColumn: '1/-1', color: 'var(--text-muted)' }}>No toys found matching your criteria. Try different interests!</p>
              )}
            </div>
          </div>
        )}
      </main>

      <WalkingPet />
      <Chatbot />
      <BlogModal isOpen={isBlogOpen} onClose={() => setIsBlogOpen(false)} />

      <footer style={{ padding: 'var(--spacing-lg) 0', marginTop: 'var(--spacing-xl)', borderTop: '1px solid var(--border)', position: 'relative', zIndex: 60, background: 'white' }}>
        <div className="container" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
          <p>© {new Date().getFullYear()} PetToyFinder AI. 🐶🐱</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
