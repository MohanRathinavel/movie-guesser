import React, { useState } from 'react';
import './App.css';

const puzzles = [
  {
    emojis: '🌊🐟🔍',
    answer: 'finding nemo',
    hint: 'Animated fish adventure',
  },
  {
    emojis: '🦁👑🌍',
    answer: 'the lion king',
    hint: 'Animated lions and circle of life',
  },
  {
    emojis: '🧙‍♂️⚡🧹',
    answer: 'harry potter',
    hint: 'Wizard boy with scar',
  },
  {
    emojis: '🚀🌌👨‍🚀',
    answer: 'interstellar',
    hint: 'Space travel and black holes',
  },
  {
    emojis: '🦈🏖️',
    answer: 'jaws',
    hint: 'Famous shark thriller',
  },
  {
    emojis: '👻🚫',
    answer: 'ghostbusters',
    hint: 'Who you gonna call?',
  },
  {
    emojis: '🦁🦁🦁',
    answer: 'the lion king',
    hint: 'Wait... another one? No, just kidding — add your own!',
  },
  // Add 10–20 more from the images or online lists
];

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [guess, setGuess] = useState('');
  const [message, setMessage] = useState('');
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const currentPuzzle = puzzles[currentIndex];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (guess.trim().toLowerCase() === currentPuzzle.answer.toLowerCase() ||
        guess.trim().toLowerCase().includes(currentPuzzle.answer.toLowerCase())) {
      setMessage('Correct! 🎉');
      setScore(score + 1);
      setTimeout(nextPuzzle, 1500);
    } else {
      setMessage('Wrong! Try again 😕');
    }
    setGuess('');
  };

  const nextPuzzle = () => {
    if (currentIndex + 1 < puzzles.length) {
      setCurrentIndex(currentIndex + 1);
      setMessage('');
    } else {
      setGameOver(true);
      setMessage(`Game Over! Your score: ${score}/${puzzles.length}`);
    }
  };

  const restart = () => {
    setCurrentIndex(0);
    setScore(0);
    setMessage('');
    setGameOver(false);
  };

  return (
    <div className="App">
      <h1>Movie Guesser 🎬</h1>
      <p>Guess the movie from the emojis!</p>

      <div className="emoji-display">
        {currentPuzzle.emojis}
      </div>

      <p className="hint">Hint: {currentPuzzle.hint}</p>

      {!gameOver ? (
        <>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              placeholder="Your guess..."
              required
            />
            <button type="submit">Guess</button>
          </form>

          <p className="message">{message}</p>
          <p>Score: {score} / {puzzles.length}</p>
          <p>Puzzle {currentIndex + 1} of {puzzles.length}</p>
        </>
      ) : (
        <>
          <h2>{message}</h2>
          <button onClick={restart}>Play Again</button>
        </>
      )}
    </div>
  );
}

export default App;