import { useState } from 'react';
import catImage from '../assets/images/cat.svg';
import './DancingCat.css';

function DancingCat() {
  const [isPlaying, setIsPlaying] = useState(true);

  const toggleAnimation = () => {
    setIsPlaying(!isPlaying);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleAnimation();
    }
  };

  return (
    <div className="dancing-cat-container">
      <h1 className="title">Dancing Cat</h1>

      <div className={`cat-wrapper ${isPlaying ? 'dancing' : 'paused'}`}>
        <img
          src={catImage}
          alt="Dancing cat"
          className="cat-image"
        />
      </div>

      <button
        className="control-button"
        onClick={toggleAnimation}
        onKeyPress={handleKeyPress}
        aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
      >
        {isPlaying ? '⏸ Pause' : '▶ Play'}
      </button>

      <p className="instruction">
        Click the button to {isPlaying ? 'stop' : 'start'} the dance!
      </p>
    </div>
  );
}

export default DancingCat;
