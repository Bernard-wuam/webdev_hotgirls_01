import { useEffect, useRef, useState } from "react";
import { useChat } from "./ChatForm";
import { type InfiniteData, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../../../context/Auth";
import { jwtDecode, type JwtPayload } from "jwt-decode";
import { getVote, type Comments } from "../model/CommentModel";
import { apiClient } from "../../../context/api/client";
import { HandThumbUpIcon, HandThumbDownIcon, TrashIcon } from '@heroicons/react/24/solid'


export interface userInfo extends JwtPayload {
    userInfo: { userPublicId: string };

}

export function Comment({ comment, postPublicId }: { comment: Comments; postPublicId: string }) {
    const setChat = useChat(state => state.setMessage)
    const { accessToken } = useAuth();
    const queryClient = useQueryClient();
    const [userPublicId, setUserPublicId] = useState<string | null>(null);

    const likePublicId = "d7e080df-e585-11f1-8443-00155d26b8c9";
    const disLikePublicId = "da503c97-e585-11f1-8443-00155d26b8c9";



    useEffect(() => {
        setChat("" as string)
        if (accessToken) {
            const payload = jwtDecode<userInfo>(accessToken);
            setUserPublicId(payload.userInfo.userPublicId)
        }
    }, [accessToken])



    const postVoteMutation = useMutation({
        mutationFn: async ({
            postId,
            commentId,
            vote,
        }: {
            postId: string;
            commentId: string;
            vote: string;
        }) => {
            const response = await apiClient.post(
                `posts/${postId}/comments/${commentId}/vote`,
                { commentPublicId: commentId, commentVoteTypePublicId: vote },

            );
            return response.data;
        },
        onSuccess: (_data, variables) => {
            queryClient.invalidateQueries({
                queryKey: ["posts", postPublicId, "comments", variables.commentId],
            });
        },

    });


    const deleteCommentMutation = useMutation({
        mutationFn: async () => {
            const response = await apiClient.delete(`posts/${postPublicId}/comments/${comment.commentPublicId}`);
            return response.data;
        },
        onSuccess: async () => {
            queryClient.setQueryData<InfiniteData<{ data: Comments[], nextCursor: string | null }>>(["posts", postPublicId, "comments"],
                (old) => {
                    if (!old) return old;
                    return {
                        ...old,
                        pages: old.pages.map(e => ({
                            ...e,
                            data: e.data.filter(e => e.commentPublicId != comment.commentPublicId)
                        }))
                    }
                }
                // (old) => old?.pages.filter((c) => c.commentPublicId !== comment.commentPublicId)
            )

            queryClient.invalidateQueries({
                queryKey: ["posts", postPublicId, "comments"],

            });
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: ["posts", postPublicId, "comments"], exact: true }),
                queryClient.invalidateQueries({ queryKey: ["posts"] })
            ])

            //await router.invalidate()
        },

    });

    const pRef = useRef<HTMLParagraphElement | null>(null);
    const { data, isLoading, isError } = getVote(postPublicId, comment.commentPublicId);

    if (isError) {
        console.log("error ocurred..")
    }

    return <div className='flex gap-2 bg-gray-600 rounded-sm px-4 py-3 '>
        <figure className='flex flex-col w-fit items-center'>
            <img src={comment.profileImage} alt=""
                className='size-8 rounded-full object-cover' />
            <figcaption className='text-white text-xs font-thin w-18 line-clamp-1'>
                {comment.userName}
            </figcaption>
        </figure>
        <div className='text-gray-100 text-[15px] whitespace-pre-wrap w-full'>
            <p ref={pRef} className='text-sm '>
                {comment.message}
            </p>
            <ul className='flex gap-4 text-sm w-full mt-2 mr-auto font-thin text-gray-300'>
                <button
                    onClick={() => postVoteMutation.mutate({ postId: postPublicId, commentId: comment.commentPublicId, vote: likePublicId })}
                    className={`cursor-pointer active:text-gray-500 transition-colors duration-500 ${data == likePublicId ? "text-red-500" : ""}`}
                >
                    <HandThumbUpIcon className="size-6" />

                </button>

                <button
                    onClick={() => postVoteMutation.mutate({ postId: postPublicId, commentId: comment.commentPublicId, vote: disLikePublicId })}
                    className={`cursor-pointer  active:text-gray-500 transition-colors duration-500 ${data == disLikePublicId ? "text-red-500" : ""}`}
                >
                    <HandThumbDownIcon className="size-6" />
                </button>
                <button className='cursor-pointer hover:text-gray-400 active:text-gray-500 transition-colors duration-500'>reply</button>
                {
                    (userPublicId == comment.userPublicId) &&
                    <button onClick={() => { setChat(pRef.current?.innerText as string) }}
                        className='cursor-pointer hover:text-gray-400 active:text-gray-500 transition-colors duration-500'

                    >edit</button>
                }
                {
                    (userPublicId == comment.userPublicId) &&
                    <button className='ml-auto cursor-pointer hover:text-gray-400 active:text-gray-500 transition-colors duration-500'
                        onClick={() => {

                            deleteCommentMutation.mutate()
                        }}
                    >
                        <TrashIcon className="size-6" />
                        {/* delete */}
                    </button>
                }
            </ul>
        </div>

    </div>
}