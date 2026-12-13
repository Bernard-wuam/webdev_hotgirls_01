import { createFileRoute, Outlet } from '@tanstack/react-router'
import { useInView } from 'react-intersection-observer'
import React from 'react';
import { usePostInfinitScroll } from '../../components/post/model/PostModel';
import Post from '../../components/post/delegate/Post';
import axios from 'axios';




export const Route = createFileRoute('/posts/')({
    component: RouteComponent,

})

function RouteComponent() {

    const { isPending, data, isFetchingNextPage, error, fetchNextPage, hasNextPage, isFetching } = usePostInfinitScroll();
    const { ref, inView } = useInView()

    React.useEffect(() => {
        if (inView && hasNextPage && !isFetchingNextPage) {
            fetchNextPage()
        }
    }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage])

    if (isPending) return <div className="pt-40 text-gray-200"> Loading...</div>;
    if (error) return <div className="pt-40 text-red-400"> error loading data... </div>


    return <section>

        <section className="relative grid  md:grid-cols-2 gap-10 lg:grid-cols-3  lg:gap-12 text-white text-2xl">
            {data.pages.map(page => <React.Fragment key={page.cursor}>
                {page.post.map(post => <Post key={post.postPublicId} post={post} />)}
            </React.Fragment>)}
        </section>
        <div className='flex justify-center text-white mt-5 text-sm'>
            <button
                ref={ref}
                onClick={() => fetchNextPage()}
                disabled={!hasNextPage || isFetchingNextPage}
            >
                {isFetchingNextPage
                    ? 'Loading more...'
                    : hasNextPage
                        ? 'Load Newer'
                        : 'Nothing more to load'}
            </button>
        </div>
        <div>
            {isFetching && !isFetchingNextPage
                ? 'Background Updating...'
                : null}
        </div>

    </section>
}
