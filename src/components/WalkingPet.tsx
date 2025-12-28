import React from 'react';

// Simple CSS animation for walking
// Using a gif for simplicity and better visuals than pure CSS shapes in this context
// For a "premium" feel, we'd normally use a Lottie file or SVG animation, but a high quality GIF works well here.
const WalkingPet: React.FC = () => {
    return (
        <div className="walking-container" style={{
            position: 'fixed',
            bottom: '0',
            left: '0',
            width: '100%',
            height: '100px',
            pointerEvents: 'none',
            zIndex: 50,
            overflow: 'hidden'
        }}>
            <style>{`
        @keyframes walkAcross {
          0% { transform: translateX(-100px); }
          100% { transform: translateX(100vw); }
        }
        .walker {
          position: absolute;
          bottom: 0;
          height: 80px;
          animation: walkAcross 20s linear infinite;
        }
      `}</style>
            <img
                src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcDdtY255ODN5eG02aW1yY3V4aW1yY3V4aW1yY3V4aW1yY3V4JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1z/Is0jxyqYk06Vp1oGvC/giphy.gif"
                alt="Walking Dog"
                className="walker"
            />
        </div>
    );
};

export default WalkingPet;
