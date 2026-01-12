import React, { useEffect ,useState} from 'react'
import getMovieByGenreId from './../services/GlobalApi'
import GlobalApi from './../services/GlobalApi'
import Moviecard from './Moviecard'

const Movie = (props) => {
    const [mov, setmov] = useState([])
    useEffect(()=>{
  getMovieByGenreId()
    },[])
    const getMovieByGenreId=()=>{
        GlobalApi.getMovieByGenreId(props.id).then(resp=>{
            console.log(resp.data.results)
            // setMovieList(resp.data.results)
            setmov(resp.data.results)
           

        })
    }
  return (
    <div className='text-3xl text-white flex flex-col gap-4'>
        <h2 className='text-xl lg:text-4xl'>{props.genre}</h2>
        <div className='flex w-full gap-5 overflow-auto py-4 lg:px-1 lg:gap-10'>
        {
            mov.map((elem)=>{
                return <Moviecard poster_path={elem.poster_path} />
            })
        }
        </div>
    </div>
  )
}

export default Movie