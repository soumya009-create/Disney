import { useState } from 'react'
import React, { useEffect } from 'react'
import GlobalApi from '../services/GlobalApi'
const IMAGE_BASE_URL="https://image.tmdb.org/t/p/original"

import { IoIosArrowBack,IoIosArrowForward } from "react-icons/io";

const Sliders = () => {
    const [arr, setarr] = useState([])
    const [Index, setIndex] = useState(0)
    useEffect(() => {
      get()
    }, [])
    
  const get=()=>{
       GlobalApi.getVideos.then(res=>{
         setarr(res.data.results)
            
        })
    }
    const next = () => {
      if (Index < arr.length - 1) setIndex(Index + 1);
    };
    
    const prev = () => {
      if (Index > 0) setIndex(Index - 1);
    };
    
  return (
<div className="relative overflow-hidden bg-[#111] px-10 py-5">

{/* Arrows */}
<IoIosArrowBack onClick={prev} className="arrow  text-3xl text-white absolute  left-0 top-1/2   -translate-y-1/2 z-10 cursor-pointer" />
<IoIosArrowForward onClick={next} className="arrow text-3xl text-white absolute right-0 top-1/2    -translate-y-1/2 z-10  cursor-pointer" />

{/* Sliding layer */}
<div
  className="flex transition-transform duration-500"
  
>
  {arr.map((elem, idx) => (
    <img
      key={idx}
      src={IMAGE_BASE_URL + elem.backdrop_path}
      style={{ transform: `translateX(-${Index * 105}%)`,
    transition:`all ease 0.5s`,
    
  }}
      className="min-w-full h-[50vh] object-cover mr-15 left-top hover:border-3 border-white cursor-pointer transition-all duration-200 animation-ease"
    />
  ))}
</div>
</div>

  )
}

export default Sliders