import React from 'react'
import '../../src/App.css'
import favIcon from '../assets/favourite.png'
import downAr from '../assets/down-arrow.png';
import delIcon from '../assets/cancel.png'

export const SongsList = () => {

    const [songs, setSongs] = React.useState([
        { id: "1",image: "", title: "Mann Mera", artist: "Shakeel" },
        { id: "2",image: "", title: "Rapp Song", artist: "Asghar" },
        { id: "3",image: "", title: "Mixed Songs", artist: "Pappu" },
        { id: "4",image: "", title: "Saiyara", artist: "Jameel" },
        { id: "5",image: "", title: "Dill Mera", artist: "Atif Aslam" },
        { id: "6",image: "", title: "Pakistani Song", artist: "Harpic" }
    ])

    function deleteSong(id) {
    setSongs(songs.filter(song => song.id !== id));
    }
  return (
    <div className='flex justify-center'>
        <div className="song-grid">
            <div className="flex justify-between">
                <h1 className='flex justify-item-start w-[100%] text-[35px] ml-[2rem]'>Songs <p className='mt-5 ml-3'><img src={downAr} alt="" /></p></h1>
            <span className='ml-[2rem] flex mr-10'>
                <button className='fiter-button w-[6rem] rounded-xl border-2 border-black p-2 mr-2 '>All</button>
                <button className='fiter-button w-[6rem] rounded-xl border-2 border-black p-2 '>Favourite</button>
            </span>
            </div>
            <ul className='grid grid-cols-3 h-[50vh] gap-10 mt-[1rem]'>
            {songs.map((song, index) =>
            (                
                <li className='song-cardd flex justify-left rounded-xl shadow-xl h-[12vh] w-[30vw] cursor-pointer'>
                    <div className="song-id bg-blue-500 w-20 rounded-xl text-center">
                        <div className="song"><p className='text-[2rem] text-white font-bold mt-[8px]'>{song.id}</p></div>
                    </div>
                    <div className="song-credentials font-mono ml-[10px] flex justify-between w-[80%]">
                        <div className="card-l">
                            <div className="song-name text-[25px]">{song.title}</div>
                            <div className="song-artist">{song.artist}</div>
                        </div>
                        <div className="card-r mt-5 flex justify-item-start gap-3 mr-3">
                            <img className='h-[35px] w-[35px]' src={favIcon} alt="" />                            
                            <img onClick={() => deleteSong(song.id)} className='h-[35px] w-[35px]' src={delIcon} alt="" />                            
                        </div>
                    </div>
                </li>
            ))}
        </ul>
        </div>
    </div>
  )
}
