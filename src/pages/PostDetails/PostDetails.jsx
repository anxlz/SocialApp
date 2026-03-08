import { getSinglePost } from "../../Services/posts.service";
import { useNavigate, useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import Loader from "../../components/Shared/Loader/Loader";
import PostCard from "../../components/Posts/PostCard";
import { IoArrowBack } from "react-icons/io5";

export default function PostDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["singlePost", id],
    queryFn: () => getSinglePost(id),
    select: (data) => data.data.data.post,
  });

  if (error?.response?.data.message === "Post Not Found") {
    return (
      <div class="mx-auto max-w-3xl space-y-4 mt-5">
        <button onClick={()=> navigate(-1)} class="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50 cursor-pointer">
          <IoArrowBack/>
          Back
        </button>
        <div class="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 shadow-sm">
          Post not found.
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <Error
        error={error.response ? error.response.data.message : error.message}
      />
    );
  }

  if (isLoading) {
    return <Loader />;
  }

  return (
    <>
      <div className="w-full py-12 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto space-y-6">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-slate-700 hover:text-blue-600 transition bg-slate-50 px-3 py-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-200 cursor-pointer"
        >
          <IoArrowBack size={18} />
          <span className="text-sm sm:text-base font-medium">Back</span>
        </button>

        <div className="bg-transparent">
          {data && <PostCard post={data} isPostDetails={true} />}
        </div>
      </div>
    </>
  );
}
