
import type {Product} from "../types";
import {Plus, Star} from "lucide-react";
import {useNavigate} from "react-router-dom";
import {useCart} from "../context/Cart.tsx";
type ProductProps = {
    product:Product
}
const currency = `$`
const ProductCard = ({product}:ProductProps) => {
const {addToCart} = useCart()
    const navigate = useNavigate();
    return (
        <div onClick={() => {
            navigate(`/products/${product?._id}`)
            window.scrollTo(0,0)
        }} className={'bg-white rounded-2xl overflow-hidden transtion-all duration-300 animate-fade-in shadow hover:shadow-md group cursor-pointer'}>
        <div className="relative aspect-square overflow-hidden">
            <img className={'object-cover w-full h-full p-4 group-hover:p-2 transition-all '} src={product.image} alt={product.name}  />

            <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                {product?.discount > 0 && <span className={'bg-app-orange text-xs rounded-full px-3 py-1 text-white text-[10px]            font-semibold uppercase'}>{product?.discount}% Off</span>}
            </div>
        </div>
        {/*    product info */}
            <div className='p-3.5 text-zinc-700 '>
               <h1 className={'text-sm line-clamp-2 leading-snug mb-1.5'}>{product?.name}</h1>

            {/* ratting */}
                {
                    product?.rating > 0 &&  <div className="flex items-center gap-1 mb-2">
                        <Star className={'size-3 text-app-warning fill-app-warning'}/>
                        <span className={'text-xs text-app-text'}>{product?.rating}</span>
                        <span className={'text-xs text-app-text-light'}>({product?.reviewCount})</span>
                    </div>
                }

                {
                    product?.price > 0 &&  <div className="flex items-center justify-between gap-1 mb-2">
<div className={'flex items-center gap-1 mb-2'}>
    <h2 className={
        'font-semibold'}>{currency}{product?.price}</h2>
    <span className='text-xs text-zinc-500'>/{product?.unit}</span>
    <span className={'line-through text-xs mx-3'}>{currency}{product.originalPrice}</span>
</div>
                    <button  onClick={(e) => {e.stopPropagation();addToCart(product)}} className={' bg-app-orange p-1 rounded-full active:scale-65 transition-transform duration-300 text-white'}><Plus className={'size-4'}/></button>
                    
                    </div>
                }
            </div>
        </div>
    )
}
export default ProductCard
