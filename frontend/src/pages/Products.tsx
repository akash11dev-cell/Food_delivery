import { Link, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import type { Product } from "../types";
import { categoriesData, dummyProducts } from "../assets/assets.ts";
import { ChevronDown, HomeIcon, SlidersHorizontal, X } from "lucide-react";
import Loading from "../components/Loader.tsx";
import ProductCard from "../components/ProductCard.tsx";



function Products() {
    const [searchParams, setSearchParams] = useSearchParams()
    const [totalPages, setTotalPages] = useState(0)
    const [loading, setLoading] = useState(false)
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
    const category = searchParams.get('category') || ""
    const [products, setProducts] = useState<Product[]>([])
    const organic = searchParams.get('organic') || ''
    const sort = searchParams.get('sort') || ''
    const page = parseInt(searchParams.get('page') || '1')
    const maxPrice = searchParams.get('maxPrice') || ''
    const minPrice = searchParams.get('minPrice') || ''
    const [activeCategories, setActiveCategories] = useState<string>('')
    console.log(searchParams);
    
    const fetchProducts = async () => {
        //setLoading(true)
        try {
            setProducts(dummyProducts.filter(p => p.category === category || category === ""))
        } catch (err) {
            console.log(err)
            setLoading(false)
        }
    }
    const activeCategory = categoriesData?.find(c => c.slug === category)
    const hasFilters = category || organic || sort || maxPrice || minPrice

    const updateFilter = (key: string, value: string) => {
        const newParams = new URLSearchParams(searchParams)
        if (value) {
            newParams.set(key, value)
            
            
        } else {
            console.log('deleting', key);
            newParams.delete(key)
        }

        if (key !== 'page') {
            newParams.delete('page')
            
            
        }
        setSearchParams(newParams)
    }
const clearFilters = () => {
    setSearchParams({})
    setActiveCategories('')
}

    useEffect(() => {
        fetchProducts()
    }, [category, organic, sort, page, maxPrice, minPrice])
    return (
        <div className='min-h-screen bg-app-cream'>
            <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <nav className="flex items-center gap-2 text-sm mb-6">
                    <Link to={'/'} className={'hover:text-app-green transiton-colors'}>
                        <HomeIcon className={'size-4'} />
                    </Link>
                    <span>/</span>
                    <span>{activeCategory? activeCategory.name : 'All Products'}</span>
                </nav>

                <div className="w-full flex  p-2 gap-4 xl:gap-10">
                    {/* left  */}
                    <aside className='bg-white shadow-xl rounded-lg p-3 sticky top-20 h-max max-h-[80vh] overflow-y-auto hidden lg:block w-64 shrink-0'>
                        <div className="flex flex-col gap-2">
{
    categoriesData?.map((c) => (
        <div onClick={() => {
            setActiveCategories(c?.name);
            updateFilter('category', c?.slug);
        }} className={`p-2 rounded-lg active:scale-65 transition-transform duration-400 cursor-pointer ${activeCategories === c?.name ? 'bg-app-green text-white font-bold':""}`}>
            <span className='text-sm'>{c?.name}</span>
        </div>
    ))
}

{/* price range */}
<div className='space-y-2'>
    <h3 className="text-app-green font-bold">Price Range</h3>
    <div className="flex items-center gap-2">4
         <input type="number" placeholder="Min" value={minPrice} onChange={(e) => updateFilter('minPrice', e.target.value)} className=" w-full border not-focus:border-app-border focus:border-app-green p-1"/>
         <span>-</span>
         <input type="number" placeholder="Max" value={maxPrice} onChange={(e) => updateFilter('maxPrice', e.target.value)} className="w-full border border-app-border focus:border-app-green p-1"/>
    </div>

</div>
{ hasFilters && (<button className=' my-2 hover:bg-red-300 hover:text-white py-2 px-4 rounded-lg w-full' onClick={clearFilters}>Clear Filters</button>)}
                        </div>
                    </aside>
                    {/* right */}
                    <div className="flex-1  shrink-0">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className='font-medium text-2xl mb-2 text-app-green'>{activeCategory ? activeCategory?.name : 'All Products'}</h2>
                            <p className='text-sm text-app-text-light'>{products?.length} Products Found</p>
                        </div>
                        <div className="flex flex-col gap-3">
                            <button className='sm:hidden tex-sm flex items-center gap-2 bg-white px-3 py-2 rounded-lg' onClick={() => setMobileFiltersOpen(true)}>
                                <SlidersHorizontal className='w-6 h-6 text-app-text-light'/> Filters
                            </button>
                           <div className='relative max-sm:hidden'>
                            <select value={sort} onChange={(e) => updateFilter('sort', e.target.value)} className='appearance-none bg-white pl-3 pr-8 py-2 rounded-lg border border-app-border focus:border-app-green'>
                                <option value="">Newest</option>
                                <option value="price_asec">Price:Low --- Hight</option>
                                <option value="price_desc">Price:Hight == Low</option>
                                <option value='rating'>Top Rated</option>
                                <option value='name'>A To Z</option>
                            </select>
                            <ChevronDown color='orange' size={20} className='absolute right-1 top-1/2 -translate-y-1/2 text-app-text-light'/>
                           </div>
                        </div>
                    </div>
                 {
                    loading ? <Loading/> : products.length === 0 ? ( <div className='h-full flex items-center justify-center text-app-green font-bold text-xl'>No Products Found</div>):(<div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 mt-10'>
                       {
                         products?.map(product => product?.stock > 0 && (
                            <ProductCard product={product} key={product?._id}/>
                         ))
                       } 
                    </div>)
                 }
                 {/* pagination */}
  {
    totalPages > 1 && (
        <div>
            {
                Array.from({length:totalPages}).map((_,i) => (
                    <button 
                    key={i}
                    className={`px-4 py-2 rounded-full ${page === i + 1 ? 'bg-app-green text-white' : 'bg-white text-app-text-light'}`}
                    onClick={() => {
                        updateFilter('page',String(i+1));
                        scrollTo(0,0);
                    }}
                    >
                        {i + 1}
                    </button>
                ))
            }
        </div>
    )
  }            
                    </div>
                </div>
            </div>

            {
                mobileFiltersOpen && (
                    <div className="fixed inset-0 bg-black/50 z-50 " onClick={() => setMobileFiltersOpen(false)}>
                        <div className="bg-white w-full max-h-[50vh] absolute bottom-0 p-4 rounded-t-lg animate-slide-in-up overflow-y-auto">
<div className='flex items-center justify-between mb-4 border-b border-app-border pb-1'>
    <h4 className="text-app-text-dark font-semibold text-lg mb-4">Filter Categories</h4>
    <div>
        <X className='size-8 hover:bg-red-200 hover:text-white rounded p-1 cursor-pointer '/>
    </div>
</div>

<div className="p-5">
    {
    categoriesData?.map((c) => (
        <div onClick={() => {
            setActiveCategories(c?.name);
            updateFilter('category', c?.slug);
        }} className={`p-2 rounded-lg active:scale-65 transition-transform duration-400 cursor-pointer ${activeCategories === c?.name ? 'bg-app-green text-white font-bold':""}`}>
            <span className='text-sm'>{c?.name}</span>
        </div>
    ))
}
{/* price range */}
<div className=' mt-5  space-y-3'>
    <h3 className="text-app-green font-bold">Price Range</h3>
    <div className="flex items-center gap-2">4
         <input type="number" placeholder="Min" value={minPrice} onChange={(e) => updateFilter('minPrice', e.target.value)} className=" w-full border not-focus:border-app-border focus:border-app-green p-1"/>
         <span>-</span>
         <input type="number" placeholder="Max" value={maxPrice} onChange={(e) => updateFilter('maxPrice', e.target.value)} className="w-full border border-app-border focus:border-app-green p-1"/>
    </div>

</div>
{ hasFilters && (<button className=' my-2 hover:bg-red-300 hover:text-white py-2 px-4 rounded-lg w-full' onClick={clearFilters}>Clear Filters</button>)}
</div>
                        </div>
                    </div>
                    
                )
            }
        </div>
    )
}

export default Products
