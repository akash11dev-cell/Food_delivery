
import {BikeIcon} from "lucide-react";
import {Link} from "react-router-dom";

const Footer = () => {
    return (
        <div className="bg-app-green text-white py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-8 pb-7">

<div className={'p-2 flex flex-col'}>
    <div className={'flex items-center gap-2 mb-3'}>
        <BikeIcon size={25}/>
        <span className={'text-lg font-medium'}>Instacart</span>
    </div>
    <p className='text-sm leading-relaxed text-zinc-500'>Bringing fresh, organic groceries straight
        from local farms to your doorstep. Nourish
        your home with Earth's finest.</p>
    <div className="flex items-center gap-3">
        ....
    </div>
</div>
               <div className={'flex flex-col gap-3'}>
                   <h1 className='font-semibold '>QUICK LINKS</h1>
                   <Link className={'text-app-text-light'} to={'/products'}>All Products</Link>
                   <Link className={'text-app-text-light'} to={'/deals'}>Flash Deals</Link>
                   <Link className={'text-app-text-light'} to={'/orders'}>Track Order</Link>
                   <Link className={'text-app-text-light'} to={'/addresses'}>Delivery Partner</Link>
               </div>

               <div className={'flex flex-col gap-3'}>
                   <h1 className='font-semibold '>Customer Services</h1>
                   <Link className={'text-app-text-light'} to={'/products'}>All Products</Link>
                   <Link className={'text-app-text-light'} to={'/deals'}>Flash Deals</Link>
                   <Link className={'text-app-text-light'} to={'/orders'}>Track Order</Link>
                   <Link className={'text-app-text-light'} to={'/addresses'}>Delivery Partner</Link>
               </div>

           </div>
                <div className={'border-t border-app-text-light pt-2'}>
<div className="flex justify-between pt-3 text-zinc-500">
    <p className={'text-sm'}>© 2026 Greatstack. All rights reserved.</p>
    <span className={'text-sm'}>Privacy Policy</span>
</div>
                </div>
            </div>
        </div>
    )
}
export default Footer
