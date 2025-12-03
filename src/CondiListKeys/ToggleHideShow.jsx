import React, { useState } from 'react'

const ToggleHideShow = () => {
    const [show, setShow] = useState(false)
  return (
    <div>
   <button onClick={() => setShow(s => !s)}>
    {show ? "hide" : "show"}
   </button>
   {show && <p>This is Text.</p> }
    </div>
  )
}

export default ToggleHideShow