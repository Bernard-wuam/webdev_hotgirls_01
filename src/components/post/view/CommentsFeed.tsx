import React from "react";
import { Comment } from "../delegate/Comments";
import type { UseQueryResult } from "@tanstack/react-query";
import type { Comments } from "../model/CommentModel";
import { TailSpin } from 'react-loader-spinner'



export function CommentFeed({ comments, postPublicId }: { comments: UseQueryResult<Comments[], Error>; postPublicId: string }) {
    const { data, isPending, error } = comments;
    if (isPending) return <div className="flex pt-10 justify-center w-full h-95 rounded-sm bg-gray-600">
        <TailSpin
            height="30"
            width="30"
            color="#4fa94d"
            ariaLabel="tail-spin-loading"
        />
    </div>
    if (error) return <div> error loading page.</div>

    const CommentWithPostId = ({ comment }: { comment: Comments }) =>
        Comment({ comment, postPublicId });

    return data.map((comment, index) => (
        <React.Fragment key={index}>
            <CommentWithPostId comment={comment} />
        </React.Fragment>
    ))
}