import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import ReactStars from 'react-stars'
function MovieCard({el}) {
  return (
    <div>
      <Card style={{ width: '18rem' , margin:"10px" }}>
      <Card.Img variant="top" src={el.posterurl} style={{minHeight:"250px" , maxHeight:"250px"}} />
      <Card.Body>
        <Card.Title>{el.name}</Card.Title>
        <Card.Text>
          {el.description}
        </Card.Text>
       <ReactStars
  count={5}
 value={el.rating}
  size={24}
  color2={'#da0a0aff'}
  edit={false} />
      </Card.Body>
    </Card>
    </div>
  )
}

export default MovieCard