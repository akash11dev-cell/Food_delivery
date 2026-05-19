import  {useState} from 'react'
import {Truck, X, ZapIcon} from "lucide-react";

const Banner = () => {
    const [bannerVisible,setBannerVisible] = useState(() => {
       return  sessionStorage.getItem('banner_dismissed') !== 'true'
    });
    const dismissBanner = (): void => {
        setBannerVisible(false)
        sessionStorage.setItem('banner_dismissed','true')
    }
    return (
        <>
            {
                bannerVisible &&   <div className={'bg-linear-to-r from-app-green via-emerald-800 to-app-green py-1 text-xs sm:text-sm text-white relative overflow-hidden'}>
                    <div className="max-w-7xl mx-auto flex-center gap-6">

                        <div className={'flex-center gap-2'}>
                            <Truck className={'size-4 shrink-0'}/>
                            <span>Free deliver on orders above $20</span>
                        </div>
                        <span className='hidden sm:inline text-slate-400 '>|</span>
                        <div className={'hidden sm:flex items-center gap-2'}>
                            <ZapIcon className={'size-4 shrink-0 text-yellow-500 fill-yellow-500'}/>
                            <span>Free deliver on orders above $20</span>
                        </div>
                        <button onClick={dismissBanner} className={'absolute right-2 top-1/2 -translate-y-1/2 transiton-colors p-1 rounded-full hover:bg-white/10'}><X className={'size-3.5'}/></button>
                    </div>
                </div>
            }
        </>

    )
}
export default Banner
