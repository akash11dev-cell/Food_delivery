import {categoriesData} from "../../assets/assets.ts";
import {Link} from "react-router-dom";


const HomeCategories = () => {
    return (
        <section className={'py-16'}>
          <div className="max-w-7xl mx-auto">
              <div>
                  <h2 className='text-2xl font-semibold'>Browse Categories</h2>
                  <p className={'text-sm text-app-text-light mt-1'}>Find exactly what you need using</p>
              </div>
              <div className="flex items-center overflow-x-scroll no-scrollbar mt-4">
                  {
                      categoriesData.map((cat) => (
                          <Link onClick={() => window.scrollTo(0,0)} to={`/products?category=${cat.slug}`} key={cat.slug} className={'group flex flex-col items-center gap-3 p-4'}>
                            <div className="size-18 sm:size-26 bg-orange-100 rounded-2xl sm:p-2 overflow-hidden group-hover:ring-2 ring-orange-300/75 transition-all">
                                <img src={cat.image} className={'w-full h-full object-contain rounded-full transiton-all'}/>
                            </div>
                              <p className={'text-xs text-center leading-tight text-zinc-600'}>{cat.name}</p>
                          </Link>
                      ))
                  }
              </div>
          </div>
        </section>
    )
}
export default HomeCategories
