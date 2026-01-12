import React from 'react'
const IMAGE_BASE_URL="https://image.tmdb.org/t/p/original";
const Moviecard = (props) => {
  return (
    <div>
        <img src={IMAGE_BASE_URL+props.poster_path} alt=""
        className='min-w-[100px] lg:min-w-[200px]  rounded-xl  object-cover hover:border-2 border-white hover:scale-105 transition-all duration-200' />
    </div>
  )
}

export default Moviecard