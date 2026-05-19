import {heroSectionData} from "../../assets/assets.ts";
import {ChevronRight, LeafIcon} from "lucide-react";
import {useNavigate} from "react-router-dom";

const Hero = () => {
    const navigate = useNavigate();
    return (
        <div className='flex items-center justify-center min-h-[540px] rounded-3xl relative overflow-hidden'>
            <img src={heroSectionData.hero_image} alt='hero' className={'absolute inset-0 h-full w-full object-cover shrink-0'}/>
            <div className="bg-linear-to-r from-app-green via-app-green/65 absolute inset-0 to-transparent">
<div className='relative max-w-7xl w-full mx-auto text-white px-4 sm:px-6 lg:px-8 py-20'>
    <div className={'max-w-xl xl:pl-10'}>
        <span className={'inline-flex items-center gap-2 bg-orange-300/10 px-3 py-1 rounded-full text-sm text-orange-300 mb-5'}>
            <LeafIcon className={'size-3'}/> Farm-fresh & Organic Foods
        </span>
<h1 className={'text-4xl lg:text-6xl sm:text-5xl font-semibold font-serif mb-5 leading-tight '}>Nourish your home <br/>
    with <span className='text-orange-300'>Earth's finest</span></h1>
        <p className={'max-w-md w-full  text-zinc-300 leading-relaxed mb-8 text-base'}>Fresh, organic groceries delivered from local farms to your
            doorstep. Quality you can taste, convenience you deserve.</p>
        <div className="flex items-center gap-4 mt-5">
            <button onClick={() => navigate('/products')} className={'flex items-center gap-3 bg-orange-500 px-4 py-2 rounded-full hover:bg-orange-400'}>Shop Now <ChevronRight className={'size-4'}/></button>
            <button className={'flex items-center gap-3 bg-orange-300/10 px-4 py-2 rounded-full hover:bg-orange-400'}>Browse Categories</button>
        </div>
    </div>
</div>
            </div>
        </div>
    )
}
export default Hero
