import React from 'react'

const Button = (props) => {
  return (
    <button className='bg-linear-to-b from-green-400 to-green-600 text-white px-8 py-3 rounded-lg text-xl hover:scale-95 cursor-pointer'>{props.content}</button>
  )
}

export default Button