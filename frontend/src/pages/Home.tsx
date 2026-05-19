import Hero from "../components/home/Hero.tsx";
import Features from "../components/home/Features.tsx";
import HomeCategories from "../components/home/HomeCategories.tsx";
import PopularProducts from "../components/home/PopularProducts.tsx";


const Home = () => {
    return (
        <div className={'min-h-screen max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-12 mx-auto'}>
            <Hero/>
            <Features/>
            <HomeCategories />
            <PopularProducts />
        </div>
    )
}
export default Home
