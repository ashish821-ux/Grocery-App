import Category from '../Category/Category';
import Heading from '../Heading/Heading'
import { useState } from 'react';
import ProductList from '../ProductList/ProductList'
import Cards from '../Cards/Cards';
import Button from '../Button/Button';

const Products = () => {

  const categories = ['All','Fruits','Vegetables','Dairy','SeaFood']
  const [activeTab, setactiveTab] = useState("All");

  let filteredItems = activeTab === 'All'
  ? ProductList :ProductList.filter(item=> item.Category===activeTab)

  const renderCards = filteredItems.slice(0,8).map(product=>{
    return(
    <Cards image={product.image} name={product.name} price={product.price}/>
    )
  })

  return (
    <section>
      <div className='max-w-360 mx-auto px-10 py-20 mt-6'>
        <Heading highlight = "Our" heading = "Products" />

        {/* Tabs */}
        <div className='flex gap-3 justify-center mt-10 flex-wrap'>
          {categories.map(Category=>{
             return (
              <button key={Category} className={`text-lg  rounded-lg px-5 py-2 cursor-pointer ${activeTab===Category ? 'bg-linear-to-b from-lime-400 to-green-600 text-white' : 'bg-zinc-100'}`}
              onClick={()=>setactiveTab(Category)}>
                {Category}
              </button>
             )
          })}
        </div>

        {/* ProductListing */}
        <div className='grid grid-cols-1 md:grid-cols-4 gap-9 mt-20'>
          {renderCards}
        </div>

        <div className='mt-20 flex justify-center'>
          <Button content ="View All" />
        </div>

      </div>
    </section>
  )
}

export default Products