import { Card, CardBody, CardFooter, Divider, Spinner } from "@heroui/react";
import { FaImage, FaSmile, FaRegThumbsUp, FaRegComment } from "react-icons/fa";
import { TbExternalLink, TbUsers } from "react-icons/tb";
import { PiShareFatLight } from "react-icons/pi";
import CommentCard from "../Comments/CommentCard";
import AppCardHeader from "../Shared/AppCardHeader/AppCardHeader";
import { Link, useNavigate } from "react-router";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { getPostComments } from "../../Services/Comments.service";
import CreateForm from "../Shared/CreateForm/CreateForm";
import { useContext, useEffect, useRef, useState } from "react";
import {
  deletePost,
  getPostLikes,
  toggleBookmark,
  toggleLike,
  updatePost,
} from "../../Services/posts.service";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { AuthContext } from "../Context/AuthContext";
import EmojiPicker from "emoji-picker-react";
import { toast } from "react-toastify";
import ImageModal from "../Shared/ImageModal/ImageModal";
import { FiShare2 } from "react-icons/fi";
import { IoClose } from "react-icons/io5";
import ShareModal from "../Shared/ShareModal/ShareModal";

export default function PostCard({ post, isPostDetails, queryKey }) {
  const {
    body,
    createdAt,
    user,
    image,
    topComment,
    id,
    commentsCount,
    likesCount,
    likes,
    sharesCount,
  } = post;
  const navigate = useNavigate();

  const { userInfo } = useContext(AuthContext);

  const [isDeleted, setIsDeleted] = useState(false);

  const [previewImageModal, setPreviewImageModal] = useState(null);
  const [showShareModal, setShowShareModal] = useState(false);

  const isLiked = likes?.some((like) => like === userInfo?.id);

  const [showLikesModal, setShowLikesModal] = useState(false);

  const isMyPost = user._id === userInfo.id;

  const canEdit = isMyPost;
  const canDelete = isMyPost;

  const queryClient = useQueryClient();
  const { data } = useQuery({
    queryKey: ["postComments", id],
    queryFn: () => getPostComments(id),
    enabled: !!isPostDetails && !!id && !isDeleted,
    select: (data) => data.data.data.comments,
  });

  const [isEditing, setIsEditing] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const [showEmoji, setShowEmoji] = useState(false);
  const emojiRef = useRef(null);

  const { register, handleSubmit, watch, setValue, reset } = useForm({
    defaultValues: { body: body, image: image },
  });

  const watchedBody = watch("body");

  const { mutate, isPending } = useMutation({
    mutationFn: ({ id, formData }) => updatePost(id, formData),
    onSuccess: () => {
      setIsEditing(false);
      setPreviewImage(null);
      reset({ body, image });
      toast.success("Post updated successfully!", {
        position: "top-right",
        autoClose: 3000,
        theme: "light",
      });
      queryClient.invalidateQueries(queryKey);
    },
  });

  const onSubmit = (data) => {
    const formData = new FormData();

    if (data.body !== body) formData.append("body", data.body);
    if (data.image !== image) formData.append("image", previewImage);

    mutate({ id, formData });
  };

  const handleEmojiClick = (emojiData) => {
    setValue("body", (watch("body") || "") + emojiData.emoji, {
      shouldDirty: true,
    });
  };

  const hasChanges = watchedBody !== body || previewImage !== null;

  const deleteMutation = useMutation({
    mutationFn: (id) => deletePost(id),
    onSuccess: () => {
      setIsDeleted(true);
      queryClient.removeQueries(["postComments", id]);
      queryClient.invalidateQueries(["all-posts"]);
    },
    onError: () => {
      toast.error("Failed to delete post");
    },
  });

  const handleDelete = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to undo this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Delete Post",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      deleteMutation.mutate(id);

      Swal.fire({
        title: "Deleted!",
        text: "Your post has been deleted.",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (showEmoji && !emojiRef.current?.contains(e.target)) {
        setShowEmoji(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showEmoji]);

  const bookmarkMutation = useMutation({
    mutationFn: () => toggleBookmark(id),

    onSuccess: () => {
      toast.success(
        post.bookmarked
          ? "Post removed from saved posts"
          : "Post saved successfully!",
        {
          position: "top-right",
          autoClose: 3000,
          theme: "light",
        },
      );
      queryClient.invalidateQueries(["posts"]);
      queryClient.invalidateQueries(["singlePost", post._id]);
    },
  });

  const likeMutation = useMutation({
    mutationFn: () => toggleLike(id),
    onSuccess: () => {
      queryClient.invalidateQueries(queryKey);
    },
  });

  const { data: likesProfiles, isLoading: likesLoading } = useQuery({
    queryKey: ["postLikes", id],
    queryFn: () => getPostLikes(id),
    enabled: !!id && showLikesModal,
  });

  const postLikes = likesProfiles?.data?.data?.likes || [];

  if (isDeleted) return null;

  return (
    <Card
      fullWidth
      className="overflow-visible relative bg-white border border-slate-100 shadow-sm rounded-2xl"
    >
      <AppCardHeader
        user={{ ...user, createdAt }}
        isPost={true}
        onEdit={() => {
          setIsEditing(true);
          setValue("body", body);
          setValue("image", image);
          setPreviewImage(null);
        }}
        onDelete={handleDelete}
        canEdit={canEdit}
        canDelete={canDelete}
        onBookmark={() => bookmarkMutation.mutate()}
        isBookmarked={post.bookmarked}
      />

      <Divider />

      <CardBody className="px-6 pb-4 pt-2">
        {isEditing ? (
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="space-y-4">
              {/* textarea */}
              <textarea
                {...register("body")}
                className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none text-sm sm:text-base"
                rows={3}
              />
              <div className="flex gap-3">
                {/* hidden file input triggered by icon */}
                <label className="inline-flex items-center gap-2 cursor-pointer text-slate-600 bg-slate-50 hover:bg-slate-100 px-3 py-2 rounded-md">
                  <FaImage size={18} className="text-slate-500" />
                  <span className="text-sm">Add image</span>

                  <input
                    type="file"
                    {...register("image")}
                    onChange={(e) => setPreviewImage(e.target.files[0])}
                    className="hidden"
                    accept="image/*"
                  />
                </label>
                <div className="flex items-center gap-3 text-slate-500">
                  <FaSmile
                    size={18}
                    className="cursor-pointer hover:text-yellow-500 hidden md:block transition"
                    onClick={() => setShowEmoji((prev) => !prev)}
                  />
                </div>
                {showEmoji && (
                  <div ref={emojiRef} className="relative">
                    <div className="absolute z-50 top-5">
                      <EmojiPicker onEmojiClick={handleEmojiClick} />
                    </div>
                  </div>
                )}
              </div>

              {/* Image preview */}
              {(previewImage || image) && (
                <div className="relative w-44 h-44 sm:w-52 sm:h-52">
                  <img
                    src={
                      previewImage ? URL.createObjectURL(previewImage) : image
                    }
                    alt="preview"
                    onClick={() => setPreviewImageModal(previewImage || image)}
                    className="w-full h-full object-cover rounded-2xl shadow-sm cursor-pointer"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewImage(null);
                      setValue("image", null);
                    }}
                    aria-label="Remove image"
                    className="absolute top-2 right-2 bg-white/90 text-red-600 rounded-full w-7 h-7 flex items-center justify-center text-sm shadow cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              )}

              {/* buttons */}
              <div className="flex gap-3 justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setIsEditing(false);
                    reset({ body, image: null });
                    setPreviewImage(null);
                  }}
                  className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-sm cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={!hasChanges || isPending}
                  className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 text-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isPending ? "Saving..." : "Save"}
                </button>
              </div>
            </div>
          </form>
        ) : (
          <>
            <Link to={`/post-details/${id}`} className="block">
              <p className="mb-3 text-sm sm:text-base lg:text-xl leading-6 text-slate-800">
                {body}
              </p>
            </Link>

            {image && (
              <div className="mt-4 w-full">
                <img
                  src={image}
                  alt={body}
                  onClick={() => setPreviewImageModal(image)}
                  className="w-full max-h-130 rounded-2xl object-cover shadow-sm cursor-pointer"
                />
              </div>
            )}
          </>
        )}
        {post.sharedPost && (
          <div className="mt-4 border border-slate-200 rounded-xl p-3 bg-slate-50">
            <div className="flex justify-between">
              <div className="flex items-center gap-2">
                <img
                  src={post.sharedPost.user.photo}
                  onClick={() =>
                    navigate(`profile/${post.sharedPost.user._id}`)
                  }
                  className="h-10 w-10 object-cover rounded-full cursor-pointer"
                />
                <div>
                  <p
                  onClick={() =>
                    navigate(`profile/${post.sharedPost.user._id}`)
                  }
                  className="text-sm font-bold text-slate-900"
                >
                  {post.sharedPost.user.name}
                </p>
                  <p
                  onClick={() =>
                    navigate(`profile/${post.sharedPost.user._id}`)
                  }
                  className="text-xs text-slate-500"
                >
                  @{post.sharedPost.user.username}
                </p>
                </div>
              </div>
              <button onClick={() => navigate(`/post-details/${post.sharedPost._id}`)} className="ml-auto inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold text-[#1877f2] hover:bg-[#e7f3ff] cursor-pointer">
                Original Post
                <TbExternalLink size={16} />
              </button>
            </div>

            <p
              onClick={() => navigate(`/post-details/${post.sharedPost._id}`)}
              className="mt-2 text-sm text-slate-700 cursor-pointer"
            >
              {post.sharedPost.body}
            </p>

            {post.sharedPost.image && (
              <img
                onClick={() => setPreviewImageModal(post.sharedPost.image)}
                src={post.sharedPost.image}
                className="mt-2 rounded-lg cursor-pointer"
              />
            )}
          </div>
        )}
      </CardBody>
      <div className="px-6 -mt-2 mb-2 flex justify-between items-center text-slate-500">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-[#1877f2] text-white rounded-full flex items-center justify-center">
            <FaRegThumbsUp className="text-xs" />
          </div>
          <span
            onClick={() => setShowLikesModal(true)}
            className="hover:underline hover:text-[#1877f2] cursor-pointer"
          >
            {likesCount ?? 0} Likes
          </span>
        </div>
        <div className="flex gap-4">
          <div className="text-xs sm:text-sm">
            <PiShareFatLight className="inline mr-1" />
            {sharesCount ?? 0} shares
          </div>
          <div className="text-xs sm:text-sm">
            {commentsCount ?? 0} comments
          </div>
          <button onClick={()=> navigate(`/post-details/${id}`)} className="rounded-md px-2 py-1 text-xs font-bold text-[#1877f2] hover:bg-[#e7f3ff] cursor-pointer">View details</button>
        </div>
      </div>

      <Divider />
      <CardFooter className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-6 py-3">
        <div className="flex items-center justify-between w-full">
          <button
            onClick={() => likeMutation.mutate()}
            className={`flex items-center gap-2 rounded-lg w-full justify-center px-8 py-2 text-lg transition cursor-pointer ${
              isLiked
                ? "bg-blue-50 text-blue-600"
                : "text-slate-700 hover:bg-slate-100"
            }`}
          >
            {likeMutation.isPending ? (
              <Spinner size="sm" color="blue" />
            ) : (
              <FaRegThumbsUp
                className={`text-lg ${
                  isLiked ? "text-blue-600" : "text-slate-600"
                }`}
              />
            )}
            <span
              className={`font-medium ${
                isLiked ? "text-blue-600" : "text-slate-600"
              }`}
            >
              {isLiked ? "Liked" : "Like"}
            </span>
          </button>

          <Link
            className="flex items-center gap-2 rounded-lg w-full justify-center px-8 py-2 text-lg text-slate-700 hover:bg-slate-100 transition cursor-pointer"
            to={`/post-details/${id}`}
          >
            <FaRegComment className="text-lg text-slate-600" />
            <span className="font-medium">Comment</span>
          </Link>

          <button
            onClick={() => setShowShareModal(true)}
            className="flex items-center gap-2 rounded-lg w-full justify-center px-8 py-2 text-lg text-slate-700 hover:bg-slate-100 transition cursor-pointer"
          >
            <FiShare2 className="text-lg text-slate-600" />
            <span className="font-medium">Share</span>
          </button>
        </div>
      </CardFooter>
      <Divider />

      <div className="px-6">
        <CreateForm
          postId={id}
          queryKey={isPostDetails ? ["postComments", id] : queryKey}
          isPost={false}
        />
      </div>

      <div className="px-6 pb-6 space-y-4">
        {isPostDetails &&
          data?.map((comment) => (
            <CommentCard
              key={comment._id}
              comment={comment}
              postUserId={user._id}
              isPostDetails={isPostDetails}
            />
          ))}

        {!isPostDetails && topComment && (
          <CommentCard
            comment={topComment}
            postUserId={user._id}
            isPostDetails={isPostDetails}
          />
        )}

        {!isPostDetails && commentsCount > 1 && (
          <Link
            className="flex justify-center mt-2 bg-slate-50 py-3 rounded-full hover:bg-slate-100 group transition-all duration-200"
            to={`/post-details/${id}`}
          >
            <div className="text-blue-600 group-hover:underline font-medium">
              View all comments
            </div>
          </Link>
        )}
      </div>
      <ImageModal
        image={previewImageModal}
        onClose={() => setPreviewImageModal(null)}
      />
      {showShareModal && (
        <ShareModal post={post} onClose={() => setShowShareModal(false)} />
      )}
      {showLikesModal && (
        <div
          onClick={() => setShowLikesModal(false)}
          className="fixed inset-0 z-1000 flex items-center justify-center bg-black/40 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-[90%] max-w-md rounded-2xl shadow-2xl py-6 px-3 max-h-[70vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center px-3 mb-4">
              <div className="flex gap-2 items-center">
                <TbUsers size={16} className="text-blue-600" />
                <h2 className="text-lg font-bold">People who liked this</h2>
              </div>
              <button
                onClick={() => setShowLikesModal(false)}
                className="text-slate-600 hover:text-slate-800 transition cursor-pointer"
              >
                <IoClose size={20} />
              </button>
            </div>
            <Divider className="mb-4" />

            {likesLoading ? (
              <p className="text-center text-slate-500">Loading...</p>
            ) : !postLikes || postLikes.length === 0 ? (
              <p className="text-center text-slate-500">No likes yet</p>
            ) : (
              postLikes?.map((user) => (
                <Link
                  key={user._id}
                  to={`/profile/${user._id}`}
                  className="flex items-center gap-3 px-3 py-2 hover:bg-slate-50 rounded-xl cursor-pointer transition"
                >
                  <img
                    src={user.photo}
                    alt={user.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />

                  <div>
                    <p className="font-medium text-slate-800">{user.name}</p>
                    <p className="text-sm text-slate-500">@{user.username}</p>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      )}
    </Card>
  );
}
