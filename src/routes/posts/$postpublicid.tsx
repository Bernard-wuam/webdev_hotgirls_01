import { createFileRoute, Outlet, } from '@tanstack/react-router'
import ChatForm from '../../components/post/delegate/ChatForm';
import { noop, useInfiniteQuery, useQuery, useSuspenseInfiniteQuery, useSuspenseQuery } from '@tanstack/react-query';
import { CommentFeed } from '../../components/post/view/CommentsFeed';
import { usePost, type Post } from '../../components/post/model/PostModel';
import { getVote, usePostComment } from '../../components/post/model/CommentModel';
import { commentQuerries } from '../../components/post/model/CommentModel';



export const Route = createFileRoute('/posts/$postpublicid')({
    component: RouteComponent,
    loader: async ({ params, context }) => {
        const { postpublicid } = params;
        context.queryClient?.query(usePost(postpublicid))
        // void context.queryClient?.query(usePostComment(postpublicid)).catch(noop)

        void context.queryClient?.infiniteQuery(commentQuerries().details(postpublicid)).catch(noop)

        // const { data, isLoading, isError } = getVote(postPublicId, comment.commentPublicId, accessToken);
        //     console.log(data, isLoading, isError, " ...the data");

    },
    pendingComponent: () => [1, 2, 3, 4].map((e) => (<div key={e} className='h-30 w-full bg-gray-300 animate-pulse rounded-sm'></div>)),
    errorComponent: () => (<div> error occured...</div>)
})

function RouteComponent() {
    const { postpublicid } = Route.useParams();

    const { data } = useSuspenseQuery(usePost(postpublicid));

    // const commentsData = useQuery(usePostComment(postpublicid))
    // const commentsData = useInfiniteQuery(commentQuerries().details(postpublicid));

    // console.log(commentsData.data.pages.flatMap.)


    return <section className='flex flex-col items-center md:items-start md:flex-row md:justify-center mt-10 gap-4 w-full'>
        <div className='flex flex-col gap-6 items-center'>
            <figure className='flex flex-col gap-2 w-fit'>
                <img src={data.postUrl} alt=""
                    className='object-cover size-96 rounded-md' />

                <figcaption className='flex gap-4 items-center text-gray-200'>
                    <span className='text-sm font-semibold'>Angella Freak</span>
                    <span>👍Like</span>
                    <button className='flex items-center justify-center px-4 py-1 rounded-sm
                                                 text-white font-semibold cursor-pointer bg-pink-500 hover:bg-pink-600 active:bg-pink-700 ml-auto transition-colors duration-500'>Follow</button>
                </figcaption>
            </figure>
            <div className='w-96'>
                <ChatForm postPublicId={data.postPublicId} />
            </div>

        </div>
        <article className='flex flex-col gap-3 w-96 max-h-screen overflow-y-scroll
                      px-2 rounded-sm  '>



            {
                // <CommentFeed
                //     comments={commentsData as Parameters<typeof CommentFeed>[0]['comments']}
                //     postPublicId={postpublicid}
                // />
                <CommentFeed postPublicId={postpublicid}/>
            }
            <Outlet />

        </article>

    </section>
}
