import React, { useState } from 'react';
import doneGIF from '../assets/done.png';
import cancel from '../assets/cancel.png';

export default function SongCard() {

  const [songName, setSongName] = useState("");

   const handleChange = (e) => {
    setSongName(e.target.value)
  }
  return (
    <div className="">
        <div className="flex justify-center mb-20">
          <div className=" main-hero w-[70vh] h-[60vh] shadow-lg bg-[lightpurple] rounded-2xl mt-10 bg-[#3083DC]"></div>
        </div>
        <div className="songForm border-2 p-5 m-5">
        <h1 className="text-center text-[2rem] font-[arial]">Include your song here</h1>
        <form className="flex justify-center mt-5">
          <input onChange={handleChange} type="text" id="songName" name="songName" className="border-[1px] indent-1 border-black rounded-md m-2 p-1 w-60"autoComplete="off"  placeholder="Enter Song Name"/>
          <button className="bg-[lightgreen] px-3 rounded-3xl"><img src={doneGIF} alt="" /></button>
          <button className="px-3 rounded-3xl"><img src={cancel} alt="" /></button>
        </form>
        <p className='text-center p-6'>Song Name = {songName}</p>
        </div>
    </div>
  )
}
