import { CardBody, Divider } from "@heroui/react";
import AppCardHeader from "../Shared/AppCardHeader/AppCardHeader";
import { useContext, useEffect, useRef, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import {
  deleteComment,
  getCommentReplies,
  toggleCommentLike,
  updateComment,
} from "../../Services/Comments.service";
import { FaImage, FaSmile } from "react-icons/fa";
import { toast } from "react-toastify";
import EmojiPicker from "emoji-picker-react";
import Swal from "sweetalert2";
import ImageModal from "../Shared/ImageModal/ImageModal";
import CreateForm from "../Shared/CreateForm/CreateForm";
import { useNavigate } from "react-router";

export default function CommentCard({
  comment,
  postUserId,
  queryKey,
  isPostDetails = false,
}) {
  const {
    commentCreator,
    content,
    createdAt,
    image,
    post,
    _id,
    likes,
    repliesCount,
  } = comment;

  const navigate = useNavigate();

  const { userInfo } = useContext(AuthContext);

  const isLiked = likes?.some((likeUserId) => likeUserId === userInfo.id);

  const [previewImageModal, setPreviewImageModal] = useState(null);

  const [showReplies, setShowReplies] = useState(false);

  const isMyComment = commentCreator._id === userInfo.id;
  const isMyPost = postUserId === userInfo.id;

  const canEdit = isMyComment;
  const canDelete = isMyComment || isMyPost;

  const [isEditing, setIsEditing] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const [showEmoji, setShowEmoji] = useState(false);
  const [isDeleted, setIsDeleted] = useState(false);
  const emojiRef = useRef(null);

  const queryClient = useQueryClient();

  const { register, handleSubmit, watch, setValue, reset } = useForm({
    defaultValues: {
      content: content || "",
      image: image || null,
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: ({ formData }) => updateComment(post, formData, _id),

    onSuccess: () => {
      setIsEditing(false);
      setPreviewImage(null);
      toast.success("Comment updated successfully!", {
        position: "top-right",
        autoClose: 3000,
        theme: "light",
      });
      queryClient.invalidateQueries(["postComments", comment.post]);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => {
      setShowReplies(false);
      queryClient.removeQueries(["commentReplies", post, _id]);
      return deleteComment(post, _id);
    },

    onSuccess: () => {
      setIsDeleted(true);
      queryClient.invalidateQueries(queryKey);
    },

    onError: () => {
      toast.error("Failed to delete comment");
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
      confirmButtonText: "Delete Comment",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      deleteMutation.mutate();
      Swal.fire({
        title: "Deleted!",
        text: "Your comment has been deleted.",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  const likeMutation = useMutation({
    mutationFn: () => toggleCommentLike(post, _id),
    onSuccess: () => {
      queryClient.invalidateQueries(["postComments", post]);
    },
  });

  const { data: repliesData, isLoading: repliesLoading } = useQuery({
    queryKey: ["commentReplies", post, _id],
    queryFn: () => getCommentReplies(post, _id),
    enabled: !isDeleted && !!_id && showReplies,
  });

  const replies = repliesData?.data.data?.replies || [];

  const onSubmit = (data) => {
    const formData = new FormData();

    if (data.content !== content) formData.append("content", data.content);

    if (previewImage !== null) formData.append("image", previewImage);

    mutate({ formData });
  };

  const hasChanges = watch("content") !== content || previewImage !== null;

  const handleEmojiClick = (emojiData) => {
    setValue("content", (watch("content") || "") + emojiData.emoji, {
      shouldDirty: true,
    });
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

  if (isDeleted) return null;

  return (
    <div className="w-full">
      <CardBody className="px-6 pb-4 pt-0">
        {isEditing ? (
          <div className="mt-5 p-4">
            <AppCardHeader
              user={{ ...commentCreator, createdAt }}
              canEdit={canEdit}
              canDelete={canDelete}
              onEdit={() => {
                setIsEditing(true);
                setValue("content", content);
                setPreviewImage(null);
              }}
              onDelete={handleDelete}
            />
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-5">
              <textarea
                {...register("content")}
                rows={2}
                className="w-full border border-slate-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none text-sm sm:text-base bg-slate-50"
              />

              <div className="relative flex gap-3 items-center">
                <label className="inline-flex items-center gap-2 cursor-pointer text-slate-600 bg-slate-50 hover:bg-slate-100 px-3 py-2 rounded-md">
                  <FaImage size={18} className="text-slate-500" />
                  <span className="hidden md:block text-sm">Add image</span>
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={(e) => setPreviewImage(e.target.files[0])}
                  />
                </label>
                <FaSmile
                  size={18}
                  className="hidden md:block cursor-pointer text-slate-500 hover:text-yellow-500 transition"
                  onClick={() => setShowEmoji((prev) => !prev)}
                />

                {/* Emoji Picker */}
                {showEmoji && (
                  <div ref={emojiRef} className="absolute top-8 left-37 z-50">
                    <EmojiPicker onEmojiClick={handleEmojiClick} />
                  </div>
                )}
              </div>

              {(previewImage || image) && (
                <div className="relative w-36 sm:w-44">
                  <img
                    src={
                      previewImage ? URL.createObjectURL(previewImage) : image
                    }
                    onClick={() => setPreviewImageModal(previewImage || image)}
                    className="w-full h-36 sm:h-40 object-cover rounded-lg shadow-sm cursor-pointer"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewImage(null);
                      setValue("image", null);
                    }}
                    className="absolute top-2 right-2 bg-white text-red-600 rounded-full w-7 h-7 text-xs flex items-center justify-center shadow cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              )}

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsEditing(false);
                    reset({ content, image });
                    setPreviewImage(null);
                  }}
                  className="px-3 py-1.5 bg-slate-100 rounded-md text-sm hover:bg-slate-200 cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={!hasChanges || isPending}
                  className="px-3 py-1.5 bg-blue-600 text-white rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isPending ? "Saving..." : "Save"}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="bg-slate-50 rounded-xl p-4 mt-5">
            <AppCardHeader
              user={{ ...commentCreator, createdAt }}
              canEdit={canEdit}
              canDelete={canDelete}
              onEdit={() => {
                setIsEditing(true);
                setValue("content", content);
                setPreviewImage(null);
              }}
              onDelete={handleDelete}
            />
            {content && (
              <p className="text-sm sm:text-base text-slate-800 leading-relaxed mt-1.5">
                {content}
              </p>
            )}

            {image && (
              <div className="mt-2">
                <img
                  src={image}
                  onClick={() => setPreviewImageModal(image)}
                  className="w-36 sm:w-44 rounded-lg object-cover shadow-sm cursor-pointer"
                />
              </div>
            )}
          </div>
        )}
        <div className="flex items-center gap-3 mt-3 text-xs md:text-sm">
          <button
            onClick={() => likeMutation.mutate()}
            className={`flex items-center gap-2 transition cursor-pointer hover:underline ${
              isLiked ? "text-blue-600 font-medium" : "text-slate-500"
            }`}
          >
            {likeMutation.isPending
              ? "Liking..."
              : `Like (${likes?.length ?? 0})`}
          </button>
          <button
            onClick={() => {
              if (!isPostDetails) navigate(`/post-details/${post}`);
              else setShowReplies(!showReplies);
            }}
            className={`flex items-center gap-2 transition cursor-pointer hover:underline ${
              showReplies ? "text-blue-600 font-medium" : "text-slate-500"
            }`}
          >
            {showReplies
              ? "Hide Replies"
              : `${isPostDetails ? `Reply (${repliesCount ?? 0})` : "View Replies"}`}
          </button>
        </div>
        {showReplies && (
          <div className="ml-13 mt-4 space-y-4">
            {repliesLoading ? (
              <p className="text-sm text-slate-400">Loading replies...</p>
            ) : replies.length > 0 ? (
              replies?.map((reply) => (
                <div key={reply._id} className="bg-slate-50 p-3 rounded-xl">
                  <AppCardHeader
                    user={{
                      ...reply.commentCreator,
                      createdAt: reply.createdAt,
                    }}
                    canEdit={false}
                    canDelete={false}
                    isCommentReply={true}
                  />
                  {reply.content && (
                    <p className="text-md text-slate-700 mt-1">
                      {reply.content}
                    </p>
                  )}
                  {reply.image && (
                    <img
                      src={reply.image}
                      className="w-28 mt-2 rounded-md cursor-pointer"
                      onClick={() => setPreviewImageModal(reply.image)}
                    />
                  )}
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-400">No replies yet.</p>
            )}
            <p className="text-xs text-slate-600 mb-1">
              Replying to {commentCreator.name}
            </p>

            <CreateForm
              queryKey={["commentReplies", post, _id]}
              isReply={true}
              postId={post}
              commentId={_id}
            />
          </div>
        )}
        <Divider className="mt-4" />
      </CardBody>
      <ImageModal
        image={previewImageModal}
        onClose={() => setPreviewImageModal(null)}
      />
    </div>
  );
}
