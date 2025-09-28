import React, { useState, useRef } from 'react';

const Card = ({ text, id , dispatch }) => {
  const [active, setActive] = useState(false);
  const ref = useRef()
  const edit = () => {
    if (active) {
      dispatch({ type: "UPDATE_TODO", payload: { id, text: ref.current.value } });
      setActive(false);
    } else {
      setActive(true);
    }
  };
  return <div className='flex items-center justify-between border-[black] border-1 p-2 rounded-xl my-2'> 
  {active ? (
    <input className='border-1 border-white' defaultValue={text} ref={ref}/>
  ) : (
    text
  )}
  <div className='flex items-center gap-5'>
    <button onClick={edit} className='w-[100px h-[25px] bg-[red] px-3 rounded-[10px]'>Edit</button>
  <button onClick={() => dispatch({ type: "REMOVE_TODO", payload: id })} className='w-[100px h-[25px] bg-[red] px-3 rounded-[10px]'>Delete</button>

  </div>
  </div>
};

export default Card;