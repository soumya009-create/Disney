import React from 'react'
import genere from '../constant/Genrelist'
import Movie from './Movie'
const Genre = () => {
    const getMovieByGenreId=()=>{
      
    }
  return (
    <div className='flex  flex-col px-5 lg:px-10'>
        {
            genere.map((elem,idx)=>{
                console.log(elem)
              return  <Movie key={idx} genre={elem.name} id={elem.id}/>
            })
        }
    </div>
  )
}

export default Genre