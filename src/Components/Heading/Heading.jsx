import React from 'react'

const Heading = (props) => {
  return (
    <div className='py-8  flex  justify-center '>
        <div>
          <h2 className='font-bold text-[2.5rem] md:text-5xl '> <span className='text-green-600'>{props.highlight} </span>{props.heading}</h2>
          <div className='h-1 w-34 bg-green-300 md:mt-6 mt-3 ml-auto'></div>
        </div>
      </div>
  )
}

export default Heading