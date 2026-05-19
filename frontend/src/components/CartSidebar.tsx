import {useCart} from "../context/Cart.tsx";
import {Minus, Plus, ShoppingBagIcon, Trash2Icon, X} from "lucide-react";
import {useState} from "react";
import Loading from "./Loader.tsx";
import {Link} from "react-router-dom";

const CartSidebar = () => {
    const [loading, setLoading] = useState(false);
const {isCartOpen,setIsCartOpen,items,updateQuantity,removeFromCart,clearCart,cartTotal} = useCart()
    const deliveryFee = cartTotal > 20 ? 0:1.99
     const grandTotal = cartTotal + deliveryFee
 const handleCheckOut = () => {
    setLoading(true)
 }
    return isCartOpen ? (
        <>
            <div className="fixed z-50 bg-black/50 transiton-opacity inset-0"/>
            {/*sidebar*/}
            <div className="fixed top-0 right-0 max-w-md w-full h-full shadow-2xl bg-white rounded z-50 animate-slide-in-right flex flex-col">
<div className="flex justify-between items-center border-b border-app-border p-5">
 <div className="flex items-center gap-2">
     <ShoppingBagIcon/>
     <h1 className={'text-lg font-medium'}>Your Cart</h1>
     <span className={'px-2 py-0.5 bg-app-cream rounded-full text-xs font-medium'}>{items.length} items</span>
 </div>
    <button onClick={() => setIsCartOpen(false)} className={' hover:bg-red-200 hover:text-white p-1 rounded'}>
        <X/>
    </button>
</div>

            {/*    items..css is remain.*/}
               <div className="flex-1 p-5 overflow-y-auto no-scrollbar">
                   {
                       items.length === 0 ? (
                           <div className={'flex flex-col items-center h-full justify-center '}>
                               <ShoppingBagIcon size={45} className={'text-zinc-300 mb-5'}/>
                               <h2 className={'text-md font-semibold text-zinc-600'}> Your Cart is Empty</h2>
                           </div>
                       ):(
                           items?.map((item) => (
                               <div key={item.product._id} className={'flex bg-app-cream/60 p-3 rounded-xl hover:shadow-md gap-3 mb-4'}>
<img src={item?.product.image} className={'size-15 object-cover rounded shrink-0'}/>
                                   <div className={' flex-1  min-w-0 '}>
<h1 className={'text-sm font-semibold truncate'}>{item?.product?.name}</h1>
                                       <p className={'text-xs text-app-text-light'}>$ {item?.product?.price.toFixed(2)}</p>
                                       <div className="flex justify-between items-center mt-2">
                                          <div className="flex items-center gap-1.5">
                                              <button onClick={() => updateQuantity(item?.product._id,item.quantity - 1)} className={'size-7 bg-white border border-app-border rounded-lg flex-center'}>
                                                  <Minus className={'size-5'}/>
                                              </button>
                                              <p className={'w-5 text-center font-semibold'}>{item?.quantity}</p>
                                              <button onClick={() => updateQuantity(item?.product?._id,item?.quantity + 1)} className={'size-7 bg-white border border-app-border rounded-lg flex-center'}>
                                                  <Plus className={'size-5'}/>
                                              </button>
                                          </div>

                                           <div>
<div className={'flex items-center gap-1.5'}>
    <span>${(item?.product?.price * item?.quantity).toFixed(2)}</span>
    <button onClick={() => removeFromCart(item?.product?._id)}>
        <Trash2Icon className={'size-5 text-app-text-light'}/>
    </button>
</div>
                                           </div>
                                       </div>
                                   </div>

                               </div>
                       ))
                       )
                   }
               </div>
             {/*footer*/}
                {items?.length > 0 && (
                    <div className={'p-5 border-t border-app-border space-y-3'}>
<div className="flex justify-between text-sm">
    <span className={'text-app-text-light'}>Subtotal:</span>
    <span className={'font-medium'}>${cartTotal.toFixed(2)}</span>
</div>
                        <div className="flex justify-between text-sm">
                            <span className={'text-app-text-light'}>Delivery Fee:</span>
                            {
             deliveryFee === 0 ? <span className={'text-app-success'}>Free</span>:`${deliveryFee.toFixed(2)}`
                            }
                        </div>
                        <div className="flex justify-between text-sm border-t border-app-border pt-3">
                            <span className={'text-app-text-light'}>Total:</span>
                            <span className={'font-medium'}>${grandTotal.toFixed(2)}</span>
                        </div>
                    </div>
                )}
                <div className="ml-auto">
                    <button
         onClick={clearCart}               className={'bg-app-orange px-3 py-0.5 rounded text-sm text-white hover:bg-orange-400 transtion-all m-2'}>Clear All</button>
                </div>
            {/*    checkout */}
<Link to={'/checkout'}>
    <button onClick={() => {handleCheckOut();setIsCartOpen(false);window.scrollTo(0,0)}} disabled={loading} className='w-full bg-app-green text-white py-1.5'>
        {loading ? <Loading /> : 'Procced To Checkout'}
    </button>
</Link>


            </div>

        </>
    ):null
}
export default CartSidebar
