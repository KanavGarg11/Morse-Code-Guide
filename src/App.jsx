import { useState, useEffect, useRef } from 'react';
import Base from './components/base/base.jsx';
import Display from './components/display/display.jsx';
import Output from './components/output/output.jsx';
import './App.css';

const DOT_TRANSITIONS = {
  start: 'e',
  e: 'i',
  i: 's',
  s: 'h',
  u: 'f',
  a: 'r',
  r: 'l',
  w: 'p',
  m: 'g',
  g: 'z',
  t: 'n',
  k: 'c',
  n: 'd',
  d: 'b',
};

const DASH_TRANSITIONS = {
  start: 't',
  t: 'm',
  m: 'o',
  g: 'q',
  n: 'k',
  k: 'y',
  d: 'x',
  i: 'u',
  s: 'v',
  e: 'a',
  a: 'w',
  w: 'j',
};

function App() {
  const [isPressed, setIsPressed] = useState(false);
  const [currentClick, setCurrentClick] = useState("#");
  const [currentLetter, setCurrentLetter] = useState("start");
  const [content, setContent] = useState("");

  const timeoutRef = useRef(null);
  const pressStartRef = useRef(0);
  const currentLetterRef = useRef("start");

  useEffect(() => {
    const clearResetTimer = () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };

    const updateLetter = (nextLetter) => {
      currentLetterRef.current = nextLetter;
      setCurrentLetter(nextLetter);
    };

    const handleKeyDown = (e) => {
      if (e.code === "Space") {
        e.preventDefault();
        if (!e.repeat) {
          clearResetTimer();
          setIsPressed(true);
          pressStartRef.current = Date.now();
        }
      }
    };

    const handleKeyUp = (e) => {
      if (e.code === "Space") {
        setIsPressed(false);
        clearResetTimer();

        const isDot = Date.now() - pressStartRef.current < 200;
        const transitions = isDot ? DOT_TRANSITIONS : DASH_TRANSITIONS;
        setCurrentClick(isDot ? "." : "_");
        updateLetter(transitions[currentLetterRef.current] ?? currentLetterRef.current);

        timeoutRef.current = setTimeout(() => {
          const letterToAppend = currentLetterRef.current;
          setCurrentClick("#");
          if (letterToAppend !== "start") {
            setContent((prev) => prev + letterToAppend);
          }
          updateLetter("start");
        }, 1000);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      clearResetTimer();
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Base currentLetter={currentLetter} />
        <Output content={content} onClear={() => setContent("")} />
      </div>
      <Display mode={isPressed} current={currentClick} />
    </>
  );
}

export default App;