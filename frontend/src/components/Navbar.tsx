import {type FormEvent, useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import {
    ArrowUpRight,
    BikeIcon,
    ChevronDown, LogOut, MapIcon,
    MenuIcon,
    PackageIcon,
    Search, ShieldIcon,
    ShoppingCartIcon,
    UserIcon,
    X
} from "lucide-react";
import type {User} from "../types";
import {useCart} from "../context/Cart.tsx";

const Navbar = () => {
    // dummy user data
    const user:Pick<User,'name' | 'email'  | 'isAdmin'> = {
      name:'Akash Developer',
        email:'akash11dev@gmail.com'
    }
   const {cartCount,setIsCartOpen} = useCart()
    const [searchQuery, setSearchQuery] = useState('');
    const [userMenuOpen, setUserMenuOpen] = useState<boolean>(true);
    const navigate = useNavigate();
    const handleSearch = (e:FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if(searchQuery.trim()){
            navigate(`/search/q=${encodeURIComponent(searchQuery.trim())}`);
        }
    }
    const handleLogout = () => {
        setUserMenuOpen(false);
        navigate('/')
    }

    return (
     <nav className={'bg-white sticky top-0 z-50 border-b border-app-border'}>
         <div className={'max-w-7xl mx-auto flex h-14 justify-between items-center px-4 lg:px-8 sm:px-6 gap-5'}>
           {/*  logo */}
           <Link to={'/'} className={'inline-flex items-center gap-2 text-[22px] font-semibold'}>
               <BikeIcon size={24}/> Instacart
           </Link>
         {/*  desktop - menu bars*/}
             <div className={'w-full flex items-center justify-end gap-4 lg:gap-10'}>
                 <div className="hidden md:flex items-center gap-6 text-sm text-zinc-500">
                     <Link to={'/'} className={''}>Home</Link>
                     <Link to={'/products'} className={''}>Products</Link>
                     <Link to={'/deals'} className={'text-app-orange'}>Deals</Link>
                 </div>
                 <form onSubmit={handleSearch} className={'hidden sm:flex flex-1 max-w-sm sm:text-sm text-xs'}>
                     <div className={'w-full relative'}>
                         <Search className={'absolute inset-0 size-4 top-1/2 -translate-y-1/2 left-2.5 text-zinc-500'}/>
                         <input className={'w-full  rounded-full bg-orange-50 pl-8 p-2 ring ring-app-orange/15 focus:ring-app-orange/30'}
value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                         />

                     </div>
                 </form>
             {/*    cart and user menu*/}
                 <div className="flex items-center gap-4">
{/*cart*/}
<button className={'relative'} onClick={() => setIsCartOpen(true)}>
    <ShoppingCartIcon className={'size-5 text-zinc-800'}/>
    {cartCount > 0 && <span className={'absolute -top-3 -right-1 size-4 bg-app-orange text-white text-[10px] rounded-full '}>{cartCount}</span>}
</button>
                 {/* user   */}
       <div className="relative">

               {
                   user ? (
                       <button onClick={() => setUserMenuOpen(!userMenuOpen)} className={'flex items-center gap-2 p-2'}>

                               <div className="size-6 bg-green-950 text-white rounded-full flex-center">
                                   {user?.name?.charAt(0).toUpperCase()}
                               </div>
                               <ChevronDown className={'size-4 text-zinc-500'}/>

                       </button>
                   ):(<div className={'flex items-center gap-2'}>
                       <Link to={'/login'} className={'flex items-center gap-2 bg-green-950 text-white rounded-full flex-center px-4 py-2 font-semibold text-sm hover:bg-app-green-light transiton-colors'}>
                           <UserIcon size={16}/> Sign In
                       </Link>
                       {userMenuOpen ? <X className={'md:hidden'} onClick={() => setUserMenuOpen(!userMenuOpen)}/>:<MenuIcon className={'md:hidden'}  onClick={() => setUserMenuOpen(!userMenuOpen)}/>}
                   </div>)
               }
       {/*user menu*/}
           {
               userMenuOpen && (
                   <>
                       <div className='fixed inset-0 z-40' onClick={() => setUserMenuOpen(false)}/>
                       <div className="bg-white w-56 absolute right-0 mt-2.5 py-2 rounded-xl shadow-lg z-50 p-2 border-app-border animate-fade-in">
                           {user && (
                               <div className={'border-b border-app-border px-4 py-2'}>
                                   <h2 className={'font-semibold text-sm text-zinc-900'}>{user?.name}</h2>
                                   <p className="text-xs text-zinc-500">
                                       {user?.email}
                                   </p>
                               </div>
                           )}
    <div onClick={() => setUserMenuOpen(false)}>
        {!user && <Link to={'/login'} className={''}>
            <UserIcon size={16}/> Sign In
        </Link>}
        {user && <Link to={'/orders'} className={'dropdown-link'}><PackageIcon size={16}/> My Orders</Link>}
        {user && <Link to={'/addresses'} className={'dropdown-link'}><MapIcon size={16}/> Addresses</Link>}
        <Link to={'/products'} className={'dropdown-link'}><ArrowUpRight size={16}/> Products</Link>
        <Link to={'/deals'} className={'dropdown-link'}><ArrowUpRight size={16}/> Deals</Link>
        {!user?.isAdmin && (
            <Link to={'/admin/products'} className={'dropdown-link'}><ShieldIcon className={'text-app-orange-dark'} size={16}/>
                <span className={'text-app-orange-dark'}>Admin Panel</span>
            </Link>
        )}
        {user && (
            <div className="border-t border-app-border pt-1">
                <button onClick={handleLogout} className="px-3 py-2 w-full flex items-center gap-2 rounded bg-red-50 hover:bg-red-200 transiton-colors text-app-error text-sm">
                    <LogOut/> Logout
                </button>
            </div>
        )}

    </div>
                       </div>
                   </>
               )
           }
       </div>
                 </div>
             </div>
         </div>
     </nav>
    )
}
export default Navbar
