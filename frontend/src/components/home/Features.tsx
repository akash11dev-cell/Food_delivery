import {LeafIcon, Truck} from "lucide-react";


const Features = () => {
    return (
        <div className={'bg-white rounded-xl py-5 border border-app-border/80 mt-10 '}>

<div className="mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        <div className={'flex items-cener gap-3'}>
            <Truck className={'size-8 bg-orange-500/10 p-1 '}/>
            <div className={'text-xs'}>
                <h1 className={'font-semibold'}>Free Delivery</h1>
                <p className={'text-zinc-400'}>Orders over $20</p>
            </div>
        </div>

        <div className={'flex items-cener gap-3'}>
            <LeafIcon className={'size-8 bg-orange-500/10 p-1 '}/>
            <div className={'text-xs'}>
                <h1 className={'font-semibold'}>100% organic</h1>
                <p className={'text-zinc-400'}>Orders over $20</p>
            </div>
        </div>
        <div className={'flex items-cener gap-3'}>
            <Truck className={'size-8 bg-orange-500/10 p-1 '}/>
            <div className={'text-xs'}>
                <h1 className={'font-semibold'}>Free Delivery</h1>
                <p className={'text-zinc-400'}>Orders over $20</p>
            </div>
        </div>

        <div className={'flex items-cener gap-3'}>
            <LeafIcon className={'size-8 bg-orange-500/10 p-1 '}/>
            <div className={'text-xs'}>
                <h1 className={'font-semibold'}>100% organic</h1>
                <p className={'text-zinc-400'}>Orders over $20</p>
            </div>
        </div>
    </div>
</div>
        </div>
    )
}
export default Features
