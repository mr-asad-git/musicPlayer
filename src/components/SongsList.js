import React from 'react'
import '../../src/App.css'
import favIcon from '../assets/favourite.png'
import greyfavIcon from '../assets/favourite-grey.png'
import downAr from '../assets/down-arrow.png';
import delIcon from '../assets/cancel.png'

export const SongsList = (props) => {
    // Add 'favourite' property to each song
    const [allSongs, setAllSongs] = React.useState([
        { id: "1", image: "", title: "Mann Mera", artist: "Shakeel", favourite: false },
        { id: "2", image: "", title: "Rapp Song", artist: "Asghar", favourite: false },
        { id: "3", image: "", title: "Mixed Songs", artist: "Pappu", favourite: false },
        { id: "4", image: "", title: "Saiyara", artist: "Jameel", favourite: false },
        { id: "5", image: "", title: "Dill Mera", artist: "Atif Aslam", favourite: false },
        { id: "6", image: "", title: "Pakistani Song", artist: "Harpic", favourite: false }
    ]);
    const [view, setView] = React.useState('all');

    // Toggle favourite state
    function toggleFavourite(id) {
        setAllSongs(allSongs =>
            allSongs.map(song =>
                song.id === id ? { ...song, favourite: !song.favourite } : song
            )
        );
    }

    // Delete song (only in 'all' view)
    function deleteSong(id) {
        setAllSongs(allSongs => allSongs.filter(song => song.id !== id));
    }

    // Filter songs to show
    const songsToShow = view === 'all'
        ? allSongs
        : allSongs.filter(song => song.favourite);

    return (
        <div className='flex flex-col items-center'>
            <div className="song-grid w-full">
                <div className="flex justify-between">
                    <h1 className='flex justify-item-start w-[100%] text-[35px] ml-[2rem]'>{props.title} <p className='mt-5 ml-3'><img src={downAr} alt="" /></p></h1>
                    <span className='ml-[2rem] flex mr-10'>
                        <button
                            className={`fiter-button w-[6rem] rounded-xl border-2 border-black p-2 mr-2 ${view === 'all' ? 'bg-black text-white' : ''}`}
                            onClick={() => setView('all')}
                        >All</button>
                        <button
                            className={`fiter-button w-[6rem] rounded-xl border-2 border-black p-2 ${view === 'favourites' ? 'bg-black text-white' : ''}`}
                            onClick={() => setView('favourites')}
                        >Favourite</button>
                    </span>
                </div>
                <ul className='grid grid-cols-3 h-[50vh] ml-10 mt-[1rem]'>
                    {songsToShow.map((song) => (
                        <li key={song.id} className='song-cardd flex justify-left rounded-xl shadow-xl h-[6vw] w-[30vw] cursor-pointer'>
                            <div className="song-id bg-blue-500 w-20 rounded-xl text-center">
                                <div className="song"><p className='text-[2rem] text-white font-bold mt-[8px]'>{song.id}</p></div>
                            </div>
                            <div className="song-credentials font-mono ml-[10px] flex justify-between w-[80%]">
                                <div className="card-l">
                                    <div className="song-name text-[25px]">{song.title}</div>
                                    <div className="song-artist">{song.artist}</div>
                                </div>
                                <div className="card-r mt-5 flex justify-item-start gap-3 mr-3">
                                    {/* Favourite button toggles state */}
                                    <img
                                        onClick={() => toggleFavourite(song.id)}
                                        className='h-[35px] w-[35px]'
                                        src={song.favourite ? favIcon : greyfavIcon}
                                        alt="Favourite"
                                        title={song.favourite ? "Remove from Favourites" : "Add to Favourites"}
                                        style={{ cursor: "pointer" }}
                                    />
                                    {/* Show delete only in 'all' view */}
                                    {view === 'all' && (
                                        <img
                                            onClick={() => deleteSong(song.id)}
                                            className='h-[35px] w-[35px]'
                                            src={delIcon}
                                            alt="Delete"
                                            title="Delete Song"
                                            style={{ cursor: "pointer" }}
                                        />
                                    )}
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
