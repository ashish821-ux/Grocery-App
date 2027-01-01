import { Heart , Plus } from "lucide-react"
import Button from "../Button/Button"

const Cards = (props) => {
  return (
      <div className="bg-zinc-100 p-5 rounded-2xl">
        {/* Card-Icons */}
        <div className="flex justify-between">
          <span className="text-3xl text-zinc-300"><Heart /></span>
          <button className="bg-linear-to-b from-green-400 to-green-600 text-white text-xl px-3 py-2 rounded-lg"><Plus  /></button>
          </div>

          {/* Card-Image */}
          <div className="w-full h-50 "><img src={props.image} alt="" className="object-contain w-full h-full"/></div>

          {/* Card-Content */}
          <div className="text-center">
            <h3 className="text-2xl font-semibold">{props.name}</h3>
            <p className="text-2xl font-bold mt-4 mb-3">${Number(props.price).toFixed(2)}</p>
            <Button content="Shop Now"></Button>
          </div>
      </div>
  )
}

export default Cards