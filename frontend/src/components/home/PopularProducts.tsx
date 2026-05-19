import {useEffect, useState} from "react";
import type {Product} from "../../types";
import {dummyProducts, heroSectionData} from "../../assets/assets.ts";
import {ArrowRightIcon} from "lucide-react";
import {Link} from "react-router-dom";
import ProductCard from "../ProductCard.tsx";

const PopularProducts = () => {
    const [products,setProducts] = useState<Product[]>([])
    useEffect(() => {
        setProducts(dummyProducts.slice(0,10))
    }, []);
    return(
        <section className={'pb-16'}>
           <div className="max-w-7xl mx-auto">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className={'text-2xl text-app-green font-semibold'}>Popular Products</h2>
                        <p className={'text-sm text-app-text-light mt-1'}>Top-rated products this season</p>
                    </div>
                    <Link className={'flex items-center gap-2  text-sm text-app-orange font-semibold hover:text-app-orange-dark transition-colors'} to={'/products'}>View All <ArrowRightIcon size={15}/></Link>
                </div>
           {/*Product listing */}
<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 xl:gap-8 mt-5">
    {
        products?.map(product => (
            <ProductCard key={product?._id} product={product}/>
        ))
    }

</div>
           </div>

        </section>
    )
}
export default PopularProducts
