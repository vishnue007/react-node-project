import Button from "../shared/Button";

const ProductCard = ({id, title, description, price, image, rating, addToCart}:{ id: string; title: string; description: string; price: number; image: string; rating: number; addToCart: (id:string, title:string, price:number) => void;}) => {

    const handleAddToCart = (id:string, title:string, price:number) =>{
        addToCart(id, title, price)
    }
  return (
    <div className="max-w-sm rounded-2xl overflow-hidden shadow-lg bg-white hover:shadow-2xl transition duration-300 group">
      
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-60 object-cover transform group-hover:scale-110 transition duration-300"
        />
        <span className="absolute top-3 left-3 bg-black text-white text-xs px-3 py-1 rounded-full">
          New
        </span>
      </div>

      <div className="p-5">
        
        <h2 className="text-lg font-semibold text-gray-800 mb-2">
          {title}
        </h2>

        <p className="text-gray-500 text-sm mb-4">
          {description}
        </p>

        <div className="flex items-center justify-between mb-4">
          <span className="text-xl font-bold text-indigo-600">
            ${price}
          </span>

          <div className="flex items-center text-yellow-400 text-sm gap-2">
            ⭐⭐⭐⭐☆  <span className="text-xl text-yellow-400">
             {rating}
          </span>
          </div>
        </div>

        <Button label="Add to Cart" className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition" onClick={() => handleAddToCart(id, title, price)} />
      </div>
    </div>
  );
}

export default ProductCard;