import React from 'react'

const VideoCard = ({info}) => {
  if (!info) return <p>Loading video...</p>;
    console.log("This is info from Video data", info );
    const {snippet, statistics} = info;
    const {title, thumbnails, channelTitle} = snippet;
    // const {id} = info;
    // console.log("This is id", info.id );

  return (
    <div className='p-2 m-2 w-70 h-80 shadow-lg rounded-2xl'>
      <img className='rounded-lg' src={thumbnails?.medium?.url} alt="thumbnail"/>
      <ul className='px-2'>
        <li className='font-medium py-1.5 text-sm'>{title}</li>
        <li className=''>{channelTitle}</li>
        <li>{statistics.viewCount}  views</li>
      </ul>
    </div>
  )
}

export default VideoCard;