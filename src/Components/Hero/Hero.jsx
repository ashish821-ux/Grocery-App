
import React from 'react'
import Grocery from '../../Assets/grocery.png'
import Button from '../Button/Button'

const Hero = () => {
  return (
    <section>
      <div className='max-w-360 mx-auto px-5 md:px-10 flex md:flex-row flex-col items-center justify-between min-h-[85vh] gap-10 py-10 mt-20'>

        {/* Hero Content */}
        <div className="w-full md:w-1/2">
          <span className='bg-green-200 px-5 py-2 text-green-600 text-sm md:text-lg rounded-full'>
            Export Best Quality...
          </span>

          <h1 className='text-5xl md:text-6xl lg:text-7xl font-bold mt-6 leading-tight'>
            Tasty Organic <br />
            <span className='text-green-600'>Fruits</span> & <span className='text-green-600'>Veggies</span> <br />
            In Your City
          </h1>

          <p className='text-zinc-600 text-base md:text-lg mt-5 mb-8 max-w-lg'>
            Bred for a high content of beneficial substances. Our product are all fresh and healthy.
          </p>

          <Button content="Shop Now" />
        </div>

        {/* Hero Image */}
        <div className='w-full md:w-1/2 flex justify-center'>
          <img
            src={Grocery}
            alt="Fresh groceries"
            className='w-full max-w-165 object-contain'
          />
        </div>

      </div>
    </section>
  )
}

export default Hero
