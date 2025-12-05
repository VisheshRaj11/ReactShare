import React, { useContext } from 'react'
import ThemeButton from './component/themeButton'
import ThemeContext from './context/ThemeContexr'
import { Link } from 'react-router-dom';
import Todo from './component/Todo';
import StopWatch from './component/StopWatch';
import User from './component/ClassComponent';

const navs = [{name: "Home", path:'/'},{name:"Projects", path:'/projects',},{name:"Contact", path:'/contact'}];

const todoList = [
  {
    id: "t1",
    task: "Finish calculator UI",
    description: "Improve dimensions and add colors",
    completed: false,
    createdAt: new Date(),
    priority: "high"
  },
  {
    id: "t2",
    task: "Prepare for CA exam",
    description: "Revise event emitters and file reading",
    completed: true,
    createdAt: new Date(),
    priority: "medium"
  },
  {
    id: "t3",
    task: "Complete Node.js file chunk reading",
    description: "Implement event-based chunk reader for CA",
    completed: false,
    createdAt: new Date(),
    priority: "high"
  },
  {
    id: "t4",
    task: "Work on estate website UI",
    description: "Add hover effects and color palette",
    completed: false,
    createdAt: new Date(),
    priority: "low"
  },
  {
    id: "t5",
    task: "Revise DSA linked list problems",
    description: "Finish insert, delete, and traversal practice",
    completed: true,
    createdAt: new Date(),
    priority: "medium"
  },
  {
    id: "t6",
    task: "Go to gym",
    description: "Evening workout from 6 to 7:30 PM",
    completed: false,
    createdAt: new Date(),
    priority: "low"
  }
];

const alertMessage = () => {
  alert("Alert Message is done");
}

const App = () => {
  const {theme} = useContext(ThemeContext);
  return (
    <div className={`${theme === "dark" ? "bg-gray-800 text-white" : "bg-white text-black"} min-h-screen`}>
      <nav className={`${theme === "dark" ? "bg-white/10 text-white" : "bg-gray-300 text-black"} p-2 flex justify-between items-center`}>
        <h2 className='text-xl'>Vishesh PortFolio's</h2>
        <ul className='flex gap-12'>
          {
            navs.map((nav, idx) => (
              <li key={idx}
              className='border px-1 rounded cursor-pointer'
              >
                <a href={`/${nav.path}`}>
                  {nav.name}
                </a>
              </li>
            ))
          }
        </ul>
      <ThemeButton/>
    </nav>
    <div>
      <Todo todoList={todoList}/>
    </div>
    <div className='mb-10'>
      <StopWatch/>
    </div>
    {/* Class component */}
    <div>
          <User name={"Vishesh"} age={21} skills={["Html","css",'react']} alertMessage={alertMessage}/>
    </div>
    </div>
  )
}

export default App