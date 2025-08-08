import React, { useEffect, useState } from 'react'
import Modal from 'react-modal';

export default function BottomModels() {

    const[isOpen, setisOpen]=useState(false);

    const handleOpen=()=>setisOpen(true);

    const handleClose=()=>setisOpen(false);


  return (
    <div>
              <button onClick={handleOpen}>ClikMe</button>

    <Modal
      
      isOpen={isOpen}
      onRequestClose={handleClose}
      >


        <h1>hii adarsh , this adarsj</h1>

        <h1>Hii, Adarsrh</h1>
        <button onClick={handleClose}>close</button>
      </Modal>
      
    </div>
  )
}

