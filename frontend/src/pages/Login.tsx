import {heroSectionData} from "../assets/assets.ts";
import {BikeIcon, EyeIcon, EyeOffIcon, Key, Mail, UserIcon} from "lucide-react";
import {Link} from "react-router-dom";
import {type ChangeEvent, type FormEvent, useState} from "react";
import Loading from "../components/Loader.tsx";


const Login = () => {
const [isLoginState,setIsLoginState] = useState<boolean>(false);
const [loading, setLoading] = useState<boolean>(false);
const [data,setData] = useState({
    name:'',
    email:'',
    password:'',
})
const [showPassword,setShowPassword] = useState<boolean>(false);
    const handleChange = (e:ChangeEvent<HTMLInputElement>) => {
      setData(prev => (
          {...prev,
              [e.target.name]: e.target.value,
          }
      ))
    }

    const handleSubmit = (e:FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try{
            setLoading(true);
            console.log(data)
             setTimeout(() => window.location.href='/',1000)
        }catch(err){
            setLoading(false);
            console.error(err)
        } finally {
            setLoading(false);
            setData({
                name:'',
                email:'',
                password:'',
            })
        }
    }
    return (
        <div className='min-h-screen flex'>
            {/*left */}
            <div className={'hidden lg:w-1/2 lg:flex items-center justify-center bg-app-green relative'}>
                <img src={heroSectionData.hero_image} className={'absolute inset-0 h-full object-cover bg-cover opacity-10 '} />
                <div className="relative px-12 text-center">
                    <h1 className={'text-4xl text-white font-semibold mb-4'}>Welcome back to Instacart</h1>
                    <p className={'text-xl text-white/60 max-w-sm mx-auto '}>Fresh groceries and organic produce,
                        delivered to your doorstep.</p>
                </div>
            </div>
            {/*right*/}
            <div className={'flex-1 flex-center bg-app-cream px-4 py-12'}>
               <div className="w-full max-w-md">
               {/*Header */}
                   <div className={'text-center mb-8'}>
                    <Link to={'/'} className={'inline-flex items-center gap-3 mb-6'}>
                        <BikeIcon className={'size-8 text-app-green '}/>
                        <span className={'text-2xl font-semibold '}>Instacart</span>
                    </Link>

                       <h1 className={'text-2xl font-semibold mb-2 text-app-green'}>
                           {
                               isLoginState ? 'Sign in to your account':'Register your account'
                           }
                       </h1>
                       <p>{isLoginState ? 'Don\'t have an account?':"Already have an Account?"} <button className={'text-orange-500 font-bold'} onClick={() => setIsLoginState(!isLoginState)}>
                           {
                               isLoginState? 'Create One':"Sign in"
                           }
                           </button></p>
                   </div>
               {/*    forms */}
                   <form className='' onSubmit={handleSubmit}>
                   {/*    login*/}
                       {
                           isLoginState ? (<>
                           <div className="my-2">
                               <label htmlFor={'email'} className={'block mb-2 text-app-green '}>Email</label>
                               <div className="relative w-full">
                                   <Mail className={'absolute inset-0 h-full left-3 size-4 '} />
                                   <input
                                       name={'email'}
                                       className={'w-full bg-white pl-10 px-3 py-2 rounded-lg border border-slate-100'} placeholder={'yourmail@gmail.com'}
   onChange={handleChange}
                                   />
                               </div>
                           </div>
                               <div className="my-2">
                                   <label htmlFor={'password'} className={'block mb-2 text-app-green '}>Password</label>
                                   <div className="flex items-center bg-white rounded-lg border border-slate-100 px-3">
                                       <Key className={'size-5 text-app-green font-bold '} />
                                       <input
                                           name={'password'}
       type={showPassword ? 'text':'password'}                                    className={' w-full pl-5 pr-5 flex-1 py-2'} placeholder={'Enter Password'}
                                           onChange={handleChange}
                                       />
                                      <div className="" onClick={() => setShowPassword(!showPassword)}>
                                          {
                                              showPassword ? <EyeOffIcon className={'size-5 text-app-green font-bold '}/>:<EyeIcon className={'size-5 text-app-green font-bold '}/>
                                          }
                                      </div>
                                   </div>
                <button type={'submit'} className={'w-full bg-app-green mt-4 py-2 rounded-lg text-white font-semibold'}>{
                    loading ? <Loading/>:'Sign In'
                }</button>
                               </div>
                           </>):(<>
                               <div className="my-2">
                                   <label htmlFor={'name'} className={'block mb-2 text-app-green '}>Name</label>
                                   <div className="relative w-full">
                                       <UserIcon className={'absolute inset-0 h-full left-3 size-4 '} />
                                       <input
                                           name={'email'}
                                           className={'w-full bg-white pl-10 px-3 py-2 rounded-lg border border-slate-100'} placeholder={'Enter your Name'}
                                           onChange={handleChange}
                                       />
                                   </div>
                               </div>
                               <div className="my-2">
                                   <label htmlFor={'email'} className={'block mb-2 text-app-green '}>Email</label>
                                   <div className="relative w-full">
                                       <Mail className={'absolute inset-0 h-full left-3 size-4 '} />
                                       <input
                                           name={'email'}
                                           className={'w-full bg-white pl-10 px-3 py-2 rounded-lg border border-slate-100'} placeholder={'yourmail@gmail.com'}
                                           onChange={handleChange}
                                       />
                                   </div>
                               </div>
                               <div className="my-2">
                                   <label htmlFor={'password'} className={'block mb-2 text-app-green '}>Password</label>
                                   <div className="flex items-center bg-white rounded-lg border border-slate-100 px-3">
                                       <Key className={'size-5 text-app-green font-bold '} />
                                       <input
                                           name={'password'}
                                           type={showPassword ? 'text':'password'}                                    className={' w-full pl-5 pr-5 flex-1 py-2'} placeholder={'Enter Password'}
                                           onChange={handleChange}
                                       />
                                       <div className="" onClick={() => setShowPassword(!showPassword)}>
                                           {
                                               showPassword ? <EyeOffIcon className={'size-5 text-app-green font-bold '}/>:<EyeIcon className={'size-5 text-app-green font-bold '}/>
                                           }
                                       </div>
                                   </div>
                                   <button disabled={loading} type={'submit'} className={'w-full bg-app-green mt-4 py-2 rounded-lg text-white font-semibold'}>{loading ? <Loading/>:'Sign Up'}</button>
                               </div>
                           </>)
                       }
                   {/*    register*/}
                   </form>
               </div>
            </div>
        </div>
    )
}
export default Login
