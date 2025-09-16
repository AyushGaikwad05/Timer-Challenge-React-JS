import React, { useState, useRef } from 'react';
import ResultModule from './ResultModule';

const TimeChallenge = ({ title, targetTime }) => {
  const timer = useRef();
  const dialog=useRef();
  const [timerStarted, setTimerStarted] = useState(false);
  const [timerExpired, setTimerExpired] = useState(false);

  function handleStart() {
    timer.current = setTimeout(() => {
      setTimerExpired(true);
  
      dialog.current.showModal();
      setTimerStarted(false);   
  setTimerExpired(false);
    }, targetTime * 1000);
    setTimerStarted(true);
   
  }

  function handleStop() {
    clearTimeout(timer.current);
    setTimerStarted(false); 
  setTimerExpired(false);
 
  }

  return (
    <>
     <ResultModule ref={dialog} targetTime={targetTime} result="lost" />
      <section className="challenge">
        <h2>{title}</h2>
        {timerExpired && <p>You Lost !</p>}
        <p className="challenge-time">
          {targetTime} second{targetTime > 1 ? 's' : ''}
        </p>

        <p>
          <button onClick={timerStarted ? handleStop : handleStart}>
            {timerStarted ? 'Stop' : 'Start'} Challenge
          </button>
        </p>

        <p>{timerStarted ? 'Time is Running' : 'Timer is Inactive'}</p>
      </section>
    </>
  );
};

export default TimeChallenge;
