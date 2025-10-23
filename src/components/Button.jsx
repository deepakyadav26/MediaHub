import React from 'react'

const Button = ({name}) => {
  return (
    <div>
        <button className='px-2.5 py-1.5 m-2 bg-gray-200 rounded-lg font-medium hover:bg-black hover:text-white'>{name}</button>
    </div>
  )
}

export default Button;