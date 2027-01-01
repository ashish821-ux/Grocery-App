import Button from '../Button/Button'
import FreshFruits from '../../Assets/fresh-fruits.png'

const Discount = () => {
  return (
    <section className='bg-zinc-100 bg-right bg-contain bg-no-repeat' style={{backgroundImage : `URL(${FreshFruits})`}}>
      <div className='md:bg-transparent bg-zinc-100 flex md:flex-row flex-col py-10 max-w-360 mx-auto px-10 mt-6'>
        <span className='md:text-9xl text-6xl text-green-500 font-bold transform md:-rotate-90 md:self-center'>20%</span>
        <div className='max-w-175'>
          <h3 className='text-4xl md:text-7xl font-bold text-zinc-800'>First Order Discount!</h3>
          <p className='text-zinc-600 my-6'>Enjoy an exclusive first order discount on our grocery website! Shop fresh essential and save big on your first purchase. Fast delivery and quality guaranteed. </p>
          <Button content ="Get a Discount" />
        </div>
      </div>
    </section>
  )
}

export default Discount