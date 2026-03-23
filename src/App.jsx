import { useState, useEffect, useRef } from "react";
import Die from "./Die";
import { nanoid } from "nanoid";
import Confetti from "react-confetti";

export default function App() {
  const [dice, setDice] = useState(() => generateAllNewDice());

  const buttonRef = useRef(null);

  let gameWon = false;
  let buttonText = "Roll Dice";
  if (
    dice.every((die) => die.isHeld === true) &&
    dice.every((die) => die.value === dice[0].value)
  ) {
    gameWon = true;
    buttonText = "New Game";
  }

  useEffect(() => {
    if (gameWon) {
      buttonRef.current.focus();
    }
  }, [gameWon]);

  function generateAllNewDice() {
    return new Array(10).fill(0).map(() => ({
      value: Math.ceil(Math.random() * 6),
      isHeld: false,
      id: nanoid(),
    }));
  }

  function rollDice() {
    if (gameWon) {
      setDice(generateAllNewDice());
    } else {
      setDice((prevDice) =>
        prevDice.map((die) =>
          die.isHeld === false
            ? { ...die, value: Math.ceil(Math.random() * 6) }
            : die
        )
      );
    }
  }

  function Hold(id) {
    setDice((prevDice) =>
      prevDice.map((dice) =>
        dice.id === id ? { ...dice, isHeld: !dice.isHeld } : dice
      )
    );
  }
  return (
    <>
      <main>
        {gameWon && <Confetti />}
        <h1 className="title">Tenzies</h1>
        <p className="instructions">
          Roll until all dice are the same. Click each die to freeze it at its
          current value between rolls.
        </p>
        <div className="dice-container">
          {dice.map((dieObj) => (
            <Die
              key={dieObj.id}
              value={dieObj.value}
              isHeld={dieObj.isHeld}
              id={dieObj.id}
              Hold={Hold}
            />
          ))}
        </div>
        <button ref={buttonRef} className="roll-dice" onClick={rollDice}>
          {buttonText}
        </button>
      </main>
    </>
  );
}
