import * as React from 'react'
import { Link, Outlet, createRootRouteWithContext } from '@tanstack/react-router'
import { AuthProvider } from '../context/Auth'
import { queryOptions, type QueryClient } from '@tanstack/react-query'
import { ArrowTrendingUpIcon, Bars3Icon, FireIcon, HomeIcon, PhoneIcon, UserIcon, UsersIcon, XMarkIcon } from '@heroicons/react/24/solid'
import axios from 'axios'
import { Drawer } from 'vaul';

// export type User = {
//     userName: string,
//     email: string,
//     role: "Admin" | "Client"
// }

type RouterContext = {
    accessToken: string | null
    /*user: User | null*/,
    queryClient: QueryClient | null
}

const useOpt = queryOptions({
    queryKey: ["users"],
    queryFn: async () => {
        const res = await axios.get("");
        return res;
    }
})

export const Route = createRootRouteWithContext<RouterContext>()({
    component: RootComponent,
    beforeLoad: ({ context }) => {
        const { accessToken } = context
        if (accessToken) {
            //console.log(accessToken, " frrrr")
        }
    }
})

function RootComponent() {
    const { accessToken } = Route.useRouteContext()

    return (
        <React.Fragment>
            <header className='fixed top-0 left-0 w-full z-50 flex items-center h-15 bg-gray-700 gap-4 text-white px-4'>
                <div className='text-white font-semibold px-4 py-2 w-fit h-fit'>
                    Logo
                </div>

                <label htmlFor="" className='flex-2 flex justify-center'>
                    <input type="text" name="" id="" placeholder='Search Product...' className='border border-gray-500
                px-4 py-1 placeholder:text-gray-500 text-base rounded-sm w-10/12 bg-gray-700
                outline-none focus-visible:border-pink-500 ' />
                </label>

                <nav className='md:flex hidden items-center flex-3 '>
                    <ul className='flex items-center py-4 gap-6 text-white text-base w-full '>
                        <Link activeProps={{ className: "text-pink-500" }} to={"/"} className="flex"><HomeIcon className="size-6" />Home</Link>
                        <Link activeProps={{ className: "text-pink-500" }} to={"/posts"} className="flex"><FireIcon className="size-6" />Hot Girls</Link>
                        {/* <Link to='/posts/$title' from='/posts' params={{ title: "some" }} className="flex"><ArrowTrendingUpIcon className="size-6" />Trending Girls</Link> */}
                        <Link activeProps={{ className: "text-pink-500" }} to={"/Dashboard"} className="flex"><UsersIcon className="size-6" />Meet Girls</Link>
                        <li className="flex"><PhoneIcon className="size-6" />Contact Us</li>
                        <li className='ml-auto flex'><UserIcon className="size-6" />User</li>
                        {!accessToken && <Link activeProps={{ className: "text-pink-500" }} to={"/login"} className="flex" search={{ redirect: "/" }}><FireIcon className="size-6" />Login</Link>}
                    </ul>
                </nav>

                <section className='md:hidden'>
                    <Drawer.Root direction='right'>
                        <Drawer.Trigger className='text-gray-100'>
                            <span className='cursor-pointer'>
                                <Bars3Icon className="size-8 text-white" />
                            </span>
                        </Drawer.Trigger>
                        <Drawer.Portal>
                            <Drawer.Overlay className='fixed inset-0 bg-black/50' />
                            <Drawer.Content className='fixed top-0 right-0 bottom-0 z-40 w-95 '>
                                <div className='bg-gray-800 h-full'>
                                    <nav className='flex justify-center flex-3 pt-10'>
                                        <ul className='flex flex-col  py-4 gap-6 text-white w-fit '>
                                            <li>🏡Home</li>
                                            <li>👟Products</li>
                                            <li>🥵Hot Deals</li>
                                            <li>☎️Contact Us</li>
                                        </ul>
                                    </nav>
                                </div>
                                <Drawer.Close className='fixed top-2 right-2 '>
                                    <XMarkIcon className="size-8 text-white" />
                                </Drawer.Close>
                            </Drawer.Content>
                        </Drawer.Portal>
                    </Drawer.Root>
                </section>
            </header>
            <section className='bg-gray-700 min-h-screen px-10 pt-10'>
                <Outlet />
            </section>

        </React.Fragment>

    )
}
