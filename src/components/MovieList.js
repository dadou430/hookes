import React from 'react'
import MovieCard from './MovieCard'
import AddMovie from './AddMovie'

function MovieList({movies, setmovies, text, rate}) {
  console.log(movies)
  return (
    <>
    <div style={{display:"flex", justifyContent:"center",marginTop:"30px"}}>
      <AddMovie movies={movies} setmovies={setmovies}/>
    </div>
  
    <div className='content'>
      {
        movies.filter((el)=>el.name.toLowerCase().includes(text.toLowerCase())&& el.rating>=rate).map((el)=><MovieCard el={el}/>).reverse()
      }
    </div>
      </>
  )
}

export default MovieList