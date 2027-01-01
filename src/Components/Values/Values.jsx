import React from 'react'
import Heading from '../Heading/Heading'
import {Heart,Leaf,Shield,Sprout} from 'lucide-react'
import Basket from '../../Assets/basket-full-vegetables.png'

const Values = () => {

  const leftcontent = value.slice(0,2).map(items=>{
    return (
      <div key={items.id} className='flex md:flex-row-reverse gap-5'>
        <div className='items-center flex'>
          <span className='w-14 h-14 flex justify-center items-center text-white text-3xl rounded-full bg-linear-to-b from-lime-400 to-green-600'>{items.icon}</span>
          </div>
        <div className='md:text-right'>
          <h3 className='font-bold text-3xl text-zinc-800'>{items.title}</h3>
          <p className='text-zinc-600'>{items.para}</p>
        </div>
      </div>
    )
  })

    const rightcontent = value.slice(2).map(items=>{
    return (
      <div key={items.id} className='flex gap-5'>
        <div className='flex items-center'>
          <span className='w-14 h-14 flex justify-center items-center text-white text-3xl rounded-full bg-linear-to-b from-lime-400 to-green-600'>{items.icon}</span>
          </div>
        <div className=''>
          <h3 className='font-bold text-3xl text-zinc-800'>{items.title}</h3>
          <p className='text-zinc-600'>{items.para}</p>
        </div>
      </div>
    )
  })

  return (
    <section >
      <div className='max-w-360 mx-auto px-10 py-20 '>

        <Heading  highlight= "Our"  heading = "Value"/>

        <div className='flex flex-col md:flex-row mt-15 gap-18 md:gap-3'>
          {/* Left Content */}
          <div className='flex flex-col md:justify-between md:min-h-100 gap-18'>{leftcontent}</div>

          {/* center Image */}
          <div className='w-1/2 md:flex items-center hidden'><img src={Basket} alt="" /></div>

          {/* Right Content */}
          <div className='flex flex-col md:justify-between md:min-h-100 gap-18'>{rightcontent}</div>
        </div>

      </div>
    </section>
  )
}

export default Values

const value = [
  {
    id: 1,
    title : "Trust",
    para : "We believe in delivering quality products at honest prices, so you can shop with confidence every time.",
    icon : <Heart fill='white' />
  },

  {
   id : 2,
   title : "Always Fresh",
   para : "From farm to your doorstep, we bring you fresh fruits and vegetables to make every meal healthier.",
   icon : <Leaf fill='white'/>
  },

  {
    id : 3,
    title : "Food Safety",
    para : "Your health comes first. Every product is carefully selected and handled to ensure freshness, quality, and safety.",
    icon : <Shield fill='white' />
  },

  {
    id: 4,
    title : "100% Organic",
    para : "Enjoy nature's goodness with carefully selected organic products that bring freshness and nutrition to your table.",
    icon: <Sprout fill='white' />
  }
]