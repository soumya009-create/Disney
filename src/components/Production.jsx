import React from 'react'
import disney from './../assets/Images/disney.png'
import marvel from './../assets/Images/marvel.png'
import nationalG from './../assets/Images/nationalG.png'
import pixar from './../assets/Images/pixar.png'
import starwar from './../assets/Images/starwar.png'

import starwarV from './../assets/Videos/star-wars.mp4'
import disneyV from './../assets/Videos/disney.mp4'
import marvelV from './../assets/Videos/marvel.mp4'
import nationalGeographicV from './../assets/Videos/national-geographic.mp4'
import pixarV from './../assets/Videos/pixar.mp4'


const Production = () => {
    const prod = [
        {
            id: 1,
            image: disney,
            video: disneyV
        },
        {
            id: 2,
            image: pixar,
            video: pixarV
        },
        {
            id: 3,
            image: marvel,
            video: marvelV
        },
        {
            id: 4,
            image: starwar,
            video: starwarV
        },
        {
            id: 5,
            image: nationalG,
            video: nationalGeographicV
        },

    ]
    return (
        <div className='flex justify-between px-7 py-7 items-center gap-1 lg:px-10 lg:gap-3'>
            {prod.map((elem, idx) => {
                
                return <div key={idx} 
                className='relative h-12.5  lg:h-32.5 lg:w-50 bg-[#111] rounded-xl overflow-hidden flex 
                items-center justify-center cursor-pointer border-2 border-gray-400 
                shadow-md hover:scale-105 hover:border-white transition-all duration-200 group'>
                      <video 
               src={elem.video} 
               autoPlay 
               loop 
               playsInline 
               className='absolute inset-0 w-full h-full object-cover z-0 opacity-0 group-hover:opacity-50'
             />
             <img src={elem.image} alt="" className='w-full h-full object-cover z-1' />
           
           </div>
            })}
        </div>
    )
}

export default Production