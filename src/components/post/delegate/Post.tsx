import { ChatBubbleBottomCenterIcon, EllipsisVerticalIcon, HandThumbUpIcon } from "@heroicons/react/16/solid"

import { Link } from "@tanstack/react-router";



const timeConverter = (iso: string) => {

    if (Number.isNaN(iso) || Number.isFinite(iso)) return "";
    const MINUTE = 60;
    const HOUR = 60 * MINUTE;
    const DAY = 24 * HOUR;
    const WEEK = 7 * DAY;
    const MONTH = 4 * WEEK;
    const YEAR = 12 * MONTH;

    const t = (Date.now() - new Date(iso).getTime()) / 1000;

    if (t < MINUTE) return ` just ago`;
    if (t < HOUR) return `${Math.floor(t / MINUTE)} minuts ago`;
    if (t < DAY) return `${Math.floor(t / HOUR)} hours${t < (2 * HOUR) ? "" : "'s"} ago`;
    if (t < WEEK) return `${Math.floor(t / DAY)} day${t < (2 * DAY) ? "" : "'s"} ago`;
    if (t < MONTH) return `${Math.floor(t / WEEK)} week${t < (2 * WEEK) ? "" : "'s"} ago`;
    if (t < YEAR) return `${Math.floor(t / MONTH)} month${t < (2 * MONTH) ? "" : "'s"} ago`;
    if (t > YEAR) return `${Math.floor(t / YEAR)} month${t < (2 * YEAR) ? "" : "'s"} ago`;
    return "";
}

export type Post = {
    postUrl: string,
    profileImage: string,
    postPublicId: string,
    title: string,
    userName: string,
    createdAt: string
}

export default function Post({ post }: { post: Post }) {
    return <div className='w-full h-full flex flex-col gap-4 relative'>
        {/* <div className='w-full h-80 rounded-sm bg-gray-300'></div> */}
        <img src={post.postUrl} alt=""
            className='h-96 w-full md:w-120 rounded-sm object-cover' />
        <div className='flex items-center gap-4'>
            <div className='size-12 rounded-full bg-gray-300'></div>
            {/* <img src={post.profileImage} alt=""
                    className='size-12 rounded-full object-cover' /> */}
            <div className='flex-1'>
                <Link
                    to="/posts/$postpublicid"
                    params={{ postpublicid: String(post.postPublicId) }}
                    className='text-gray-50 text-sm font-semibold line-clamp-2'
                >
                    {post.title}
                </Link>
                <ul className='flex gap-3 text-xs text-gray-400 font-medium mt-2'>
                    <li>{post.userName}</li>
                    <li>12k views</li>
                    <li>{timeConverter(post.createdAt)}</li>
                </ul>
            </div>
            <button className='w-7 h-full'>
                <EllipsisVerticalIcon className='text-gray-50' />
            </button>

        </div>
        <ul className='flex flex-col gap-4 items-center h-fit w-fit absolute top-10 right-2 bg-white/20 py-3 px-2 rounded-sm'>

            <li className='flex flex-col items-center'>
                <HandThumbUpIcon className='size-7 p-1 bg-gray-600 rounded-full text-gray-300' />
                <span className='text-xs font-semibold text-gray-100 mt-1'>1.5M</span>
            </li>

            <li className='flex flex-col items-center'>
                <ChatBubbleBottomCenterIcon className='size-7 p-1 bg-gray-600 rounded-full text-gray-300' />
                <span className='text-xs font-semibold text-gray-100 mt-1'>874K</span>
            </li>
        </ul>
        {/* <button className='absolute top-3 left-2 flex items-center justify-center px-4 py-1 rounded-sm
                                     text-white font-semibold cursor-pointer bg-pink-500 hover:bg-pink-600
                                      active:bg-pink-700 ml-auto transition-colors duration-500'>
                        Follow
                    </button> */}
    </div>
}
