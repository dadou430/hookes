import React from 'react'
import MovieCard from './MovieCard'
import AddMovie from './AddMovie'

function MovieList({movies}) {
  console.log(movies)
  return (
    <>
    <div style={{display:"flex", justifyContent:"center",marginTop:"30px"}}>
      <AddMovie/>
    </div>
  
    <div className='content'>
      {
        movies.map((el)=><MovieCard el={el}/>)
      }
    </div>
      </>
  )
}

export default MovieList