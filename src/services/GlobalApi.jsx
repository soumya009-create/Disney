import axios from 'axios';

const MovieApi='https://api.themoviedb.org/3'
const key='1438b1d14cb21b5b5f540358e6575183'
const movieByGenreBaseURL='https://api.themoviedb.org/3/discover/movie?api_key=2ec0d66f5bdf1dd12eefa0723f1479cf';
const getVideos=axios.get(`${MovieApi}/trending/all/day?api_key=${key}`)
const getMovieByGenreId=(id)=>
    axios.get(movieByGenreBaseURL+"&with_genres="+id)
export default{
    getVideos,
    getMovieByGenreId
}