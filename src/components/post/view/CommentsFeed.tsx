import React from "react";
import { Comment } from "../delegate/Comments";
import { useInfiniteQuery, type DefinedUseInfiniteQueryResult, type InfiniteData, type UseQueryResult } from "@tanstack/react-query";
import { commentQuerries, type Comments } from "../model/CommentModel";
import { TailSpin } from 'react-loader-spinner'



export function CommentFeed({ postPublicId }: {
    postPublicId: string
}) {
    // const { data, isPending, error, isFetching, hasNextPage, isFetchingNextPage, fetchNextPage } = comments;
    const { data, isPending, error, isFetching, hasNextPage, isFetchingNextPage, fetchNextPage } = useInfiniteQuery(commentQuerries().details(postPublicId));
    if (isPending) return <div className="flex pt-10 justify-center w-full h-95 rounded-sm bg-gray-600">
        <TailSpin
            height="30"
            width="30"
            color="#4fa94d"
            ariaLabel="tail-spin-loading"
        />
    </div>
    if (error) return <div> error loading page.</div>

    // const CommentWithPostId = ({ comment }: { comment: Comments }) =>
    //     Comment({ comment, postPublicId });

    return data.pages.map((group, index) => (
        <React.Fragment key={index}>
            {/* <CommentWithPostId comment={comment} /> */}
            {
                group.data.map(e => <Comment key={e.commentPublicId} comment={e} postPublicId={postPublicId} />)
            }
            <div>
                <button
                    onClick={() => fetchNextPage()}
                    disabled={!hasNextPage || isFetching}
                >
                    {isFetchingNextPage
                        ? 'Loading more...'
                        : hasNextPage
                            ? 'Load More'
                            : 'Nothing more to load'}
                </button>
            </div>
            <div>{isFetching && !isFetchingNextPage ? 'Fetching...' : null}</div>
        </React.Fragment>
    ))
}