import React from 'react'
import { GoHomeFill } from "react-icons/go";
import { FaSearch, FaStar, FaPlus } from "react-icons/fa";
import { LiaPhotoVideoSolid } from "react-icons/lia";
import { BiSolidVideos } from "react-icons/bi";

const Navitem = (props) => {
    const arr = [
        {
            name: 'HOME',
            icon: GoHomeFill
        },
        {
            name: 'SEARCH',
            icon: FaSearch
        },
        {
            name: 'WATCHLIST',
            icon: FaPlus
        },
        {
            name: 'MOVIES',
            icon: BiSolidVideos
        },
        {
            name: 'ORIGINALS',
            icon: FaStar
        },
        {
            name: 'SERIES',
            icon: LiaPhotoVideoSolid
        }
    ]
  return (
    <div className='flex gap-2 flex-wrap lg:gap-3 md:gap-1'>

        {
        arr.map((elem, idx) => {

            return <div key={idx} className='flex p-2 items-center justify-between font-semibold
            hover:underline  underline-offset-9 decoration-white cursor-pointer '>
            <elem.icon className='text-white'/>
            <h6 className='hidden md:block text-white p-2 md:text-xs'>{elem.name}</h6>

        </div>
        })
    }
    </div>
  )
}

export default Navitem