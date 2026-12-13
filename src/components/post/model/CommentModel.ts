import { queryOptions, useQuery } from "@tanstack/react-query";
import { apiClient } from "../../../context/api/client";

export type Comments = {
  userId: number;
  message: string;
  commentCreatedAt: string;
  commentPublicId: string;
  userName: string;
  userPublicId: string;
  profileImage: string;
  email: string;
};

export function usePostComment(postPublicId: string) {
  return queryOptions({
    queryKey: ["posts", postPublicId, "comments"],
    queryFn: async () => {
      const response = await apiClient.get<Comments[]>(
        `posts/${postPublicId}/comments`,
      );
      return response.data;
    },
  });
}

export const getVote = (postId: string, commentId: string) => {
  return useQuery({
    queryKey: ["posts", postId, "comments", commentId],
    queryFn: async () => {
      const res = await apiClient.get<string | null>(
        `posts/${postId}/comments/${commentId}/vote`,
      );
      return res.data;
    },
  });
};
