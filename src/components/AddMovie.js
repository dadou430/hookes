import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';


function AddMovie() {
    const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <div>
        <>
      <Button variant="primary" onClick={handleShow} style={{backgroundColor:"red", color:"white", border:"red"}}>
        +
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Movie</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <InputGroup hasValidation>
      <InputGroup.Text>Movie Name</InputGroup.Text>
      <Form.Control type="text" placeholder='Enter movie name'/>
      <Form.Control.Feedback type="invalid">
        Please choose a username.
      </Form.Control.Feedback>
    </InputGroup>
     <InputGroup hasValidation>
      <InputGroup.Text>Movie description</InputGroup.Text>
      <Form.Control type="text" placeholder='Enter movie description'/>
      <Form.Control.Feedback type="invalid">
        Please choose a username.
      </Form.Control.Feedback>
    </InputGroup>
     <InputGroup hasValidation>
      <InputGroup.Text>Movie Image</InputGroup.Text>
      <Form.Control type="text" placeholder='Enter movie image'/>
      <Form.Control.Feedback type="invalid">
        Please choose a username.
      </Form.Control.Feedback>
    </InputGroup>
     <InputGroup hasValidation>
      <InputGroup.Text>Movie Rating</InputGroup.Text>
      <Form.Control type="text" placeholder='Enter movie rating'/>
      <Form.Control.Feedback type="invalid">
        Please choose a username.
      </Form.Control.Feedback>
    </InputGroup>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleClose}style={{backgroundColor:"red", color:"white", border:"red"}}>
            Add
          </Button>
        </Modal.Footer>
      </Modal>
    </>
    </div>
  )
}

export default AddMovie