// import React, { useRef, useState } from 'react'

// const StopWatch = () => {
//   const [time, setTime] = useState(0);
//   const [running, setRunning] = useState(false);
//   const timeRef = useRef(null);

//   const formatTime = (t) => {
//         const min = Math.floor(t/60000);
//         const second = Math.floor((t % 60000) / 1000);
//         const mil = Math.floor((t % 1000) /10);
//         return `${String(min).padStart(2, "0")} : ${String(second).padStart(2, "0")} : ${String(mil).padStart(2, "0")} `
//   }

//   const start = () => {
//     if(!running) {
//         setRunning(true);
//         timeRef.current = setInterval(() => {
//             setTime(prev => prev + 10);
//         },10)
//     }
//   }

//   const stop = () => {
//     if(running) {
//         setRunning(false);
//         clearInterval(timeRef.current);
//     }
//   }

//   const reset = () => {
//     setRunning(false);
//     setTime(0);
//   }


//   return (
//     <div className='bg-white/20 w-1/2 text-center mx-auto'>
//         <h1>{formatTime(time)}</h1>
//         <button className="bg-green-500 text-white rounded px-3 py-1 text-xs hover:bg-green-600 m-1" onClick={start}>Start</button>
//         <button className="bg-red-500 text-white rounded px-3 py-1 text-xs hover:bg-green-600 m-1" onClick={stop}>Stop</button>
//         <button className="bg-blue-500 text-white rounded px-3 py-1 text-xs hover:bg-green-600 m-1" onClick={reset}>Reset</button>
//     </div>
//   )
// }

// export default StopWatch;


import React, { useEffect, useState } from 'react'

const StopWatch = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const formatTime = (t) => {
    const minutes = Math.floor(t/60000);
    const seconds = Math.floor((t % 60000)/ 1000);
    const mil = Math.floor((t % 1000) / 10);
    return `${String(minutes).padStart(2,'0')} : `+ `${String(seconds).padStart(2,'0')} : `+`${String(mil).padStart(2,'0')}`
  }

  useEffect(() => {
    let interval;
    if(isRunning) {
      interval = setInterval(() => {
        setTime(prev => prev + 10);
      },10);
    }
    return () => (clearInterval(interval));
  },[isRunning]);

  const start = () => {
    if(!isRunning) {
      setIsRunning(true);
    }
  }

  const stop = () => {
    if(isRunning) {
      setIsRunning(false);
    }
  }

  return (
    <div className='mx-auto w-fit'>
      <h1>{formatTime(time)}</h1>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <button onClick={() => setTime(0)}>Reset</button>
    </div>
  )
}

export default StopWatch;