import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import Adui from './assets/image/audi.jpeg'
import BMW_M4 from './assets/image/BMW_M4.jpeg'
import Ferrari from './assets/image/ferrari.jpg'
import Fortuner from './assets/image/fortuner.jpeg'
import Jaguar from './assets/image/jaguar.jpeg'
import Mahendra from './assets/image/mahendra_thar.jpeg'
import RollsRoyce from './assets/image/rolls_royce.jpeg'
import Tesla from './assets/image/tesla.jpeg'

const carData =[
  {
    carImg:Adui,
    Name:"Audi"
  },
  {
    carImg:BMW_M4,
    Name:"BMW M4"
  },
  {
    carImg:Ferrari,
    Name:"Ferrari"
  },
  {
    carImg:Fortuner,
    Name:"Fortuner"
  },
  {
    carImg:Jaguar,
    Name:"Jaguar"
  },
  {
    carImg:Mahendra,
    Name:"mahendra thar"
  },
  {
    carImg:Tesla,
    Name:"Tesla"
  },
  {
    carImg:RollsRoyce,
    Name:"Rolls Royce"
  }
]

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className=' bg-slate-300 md:m-5 '>
        <div  className='flex flex-wrap items-center justify-center md:space-x-5 text-center font-bold md:text-2xl '>
        {carData.map((data, index)=> (

          <div key={index} className='border border-black p-2 m-1 md:p-5 md:my-5 shadow-lg bg-white'>
            <img className='w-[100px] h-[100px] md:w-[300px] md:h-[300px]' src={data.carImg} alt="" />
            <p>{data.Name}</p>
          </div>
        ))}
        </div>
      </div>
    </>
  )
}

export default App
