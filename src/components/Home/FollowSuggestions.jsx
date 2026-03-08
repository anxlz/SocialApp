import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getFollowSuggestions,
  toggleFollowUser,
} from "../../Services/profile.service";
import { Link } from "react-router";
import { FiUserPlus } from "react-icons/fi";
import { Spinner } from "@heroui/react";
import { LuUsers } from "react-icons/lu";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";
import SuggestionsCard from "../Shared/SuggestionsCard/SuggestionsCard";

export default function FollowSuggestions() {
    const navigate = useNavigate()
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["followSuggestions"],
    queryFn: () => getFollowSuggestions(5),
  });

  const suggestions = data?.data?.data?.suggestions || [];

  const toggleFollow = useMutation({
    mutationFn: (userId) => toggleFollowUser(userId),

    onSuccess: () => {
      toast.success("User followed successfully");
      queryClient.invalidateQueries({
        queryKey: ["followSuggestions"],
      });
      queryClient.invalidateQueries({
        queryKey: ["profile"],
      });
    },

    onError: (error) => {
      toast.error(error?.response?.data?.message || "Something went wrong");
    },
  });

  return (
    <div className="sticky top-22 w-full p-4 bg-white rounded-xl shadow-lg space-y-4">
      <div className="flex items-center gap-2">
        <LuUsers size={20} className="text-blue-500 shrink-0" />
        <h3 className="text-lg font-semibold text-slate-800">
          Suggested Friends
        </h3>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-4">
          <Spinner size="sm" color="primary" />
        </div>
      ) : (
        <div className="space-y-3">
          {suggestions?.map(user => (
  <SuggestionsCard
    key={user._id}
    user={user}
    toggleFollow={toggleFollow}
    variant="sidebar"
  />
))}
          <button onClick={()=> navigate('/suggestions')} className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100 cursor-pointer">
            View more
          </button>
        </div>
      )}
    </div>
  );
}
