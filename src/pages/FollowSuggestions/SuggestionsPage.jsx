import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { Spinner } from "@heroui/react";
import { toast } from "react-toastify";
import SuggestionsCard from "../../components/Shared/SuggestionsCard/SuggestionsCard";
import {
  getFollowSuggestions,
  toggleFollowUser,
} from "../../Services/profile.service";
import { LuUsers } from "react-icons/lu";
import { FiArrowLeft } from "react-icons/fi";
import { useNavigate } from 'react-router';

export default function SuggestionsPage() {
  const navigate = useNavigate()
  const queryClient = useQueryClient();

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useInfiniteQuery({
      queryKey: ["allSuggestions"],
      queryFn: ({ pageParam = 1 }) => getFollowSuggestions(20, pageParam),
      getNextPageParam: (lastPage) => {
        const current = lastPage.data.meta.pagination.currentPage;
        const total = lastPage.data.meta.pagination.numberOfPages;
        return current < total ? current + 1 : undefined;
      },
    });

  const toggleFollow = useMutation({
    mutationFn: (id) => toggleFollowUser(id),
    onSuccess: () => {
      toast.success("Followed successfully");
      queryClient.invalidateQueries({ queryKey: ["allSuggestions"] });
    },
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner />
      </div>
    );
  }

  const users = data.pages.flatMap((page) => page.data.data.suggestions);

  return (
      <div className="container max-w-4xl mx-auto py-5">
        <button onClick={() => navigate('/')} className="inline-flex items-center gap-2 mb-4 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50 cursor-pointer">
         <FiArrowLeft />

          Back to feed
        </button>
      <div className="py-5 px-4 bg-white rounded-xl shadow-lg">
        <div className="flex items-center gap-3 mb-5">
          <LuUsers size={20} color="#1877f2" />

          <h2 className="text-xl font-bold">People You May Know</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {users?.map((user) => (
            <SuggestionsCard
              key={user._id}
              user={user}
              toggleFollow={toggleFollow}
              variant="grid"
            />
          ))}
        </div>

        {hasNextPage && (
          <div className="flex justify-center w-full mt-8">
            <button
              onClick={fetchNextPage}
              className="px-6 py-2 rounded-lg w-full border border-slate-300 bg-slate-50 hover:bg-slate-100 font-semibold transition cursor-pointer"
            >
              {isFetchingNextPage ? "Loading..." : "Load More"}
            </button>
          </div>
        )}
      </div>
            </div>

  );
}
