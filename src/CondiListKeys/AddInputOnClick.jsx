import React, { useState } from 'react'

const AddInputOnClick = () => {
    const [text, setText] = useState("");
    const [list, setList] = useState([])

   function addItem() {
  setList(prev => [...prev, { id: Date.now(), text }]);
  setText("");
}

 
  return (
    <div>
     <input type="text"
     value={text}
     onChange={e => setText(e.target.value)}
     
     />


     <button onClick={addItem}>Add</button>

     <ul>
        {list.map(item => (
                 <li key={item.id}>
                    {item.text}
                    </li>    
            ))
        }
     </ul>
    </div>
  )
}

export default AddInputOnClick