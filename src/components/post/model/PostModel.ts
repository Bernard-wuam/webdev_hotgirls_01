import { queryOptions, useInfiniteQuery } from "@tanstack/react-query";
import { apiClient } from "../../../context/api/client";

export type Post = {
  title: string;
  postUrl: string;
  userName: string;
  createdAt: string;
  postPublicId: string;
  userPublicId: string;
  profileImage: string;
  publicUserId: string;
};

export type GetPost = {
  cursor: string;
  post: Post[];
};
export function usePostInfinitScroll() {
  return useInfiniteQuery({
    queryKey: ["posts", "list"],
    queryFn: async ({ pageParam }) => {
      const response = await apiClient.get<GetPost>("posts", {
        params: {
          limit: 6,
          after: pageParam ?? undefined,
        },
      });
      return response.data;
    },
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage) => lastPage.cursor,
    staleTime: 60_000,
  });
}

export type SinglePost = {
  postUrl: string;
  postTitle: string;
  postPublicId: string;
  postUserName: string;
  postCreatedAt: string;
  postUserPublicId: string;
  postUserProfileImage: string;
};

export function usePost(postPublicId: string) {
  return queryOptions({
    queryKey: ["posts", postPublicId],
    queryFn: async () => {
      const response = await apiClient.get<SinglePost>(
        `posts/${postPublicId}`,
      );
      return response.data;
    },
  });
}
