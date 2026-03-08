import { useState } from "react";
import { IoClose } from "react-icons/io5";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { sharePost } from "../../../Services/posts.service";
import { toast } from "react-toastify";

export default function ShareModal({ post, onClose }) {
  const [body, setBody] = useState("");
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: () => sharePost(post.id, body ? { body } : {}),
    onSuccess: () => {
      toast.success("Post shared successfully 🔥");
      queryClient.invalidateQueries(["home-posts"]);
      queryClient.invalidateQueries(["all-posts"]);
      onClose();
    },
    onError: () => {
      toast.error("Failed to share post");
    },
  });

  return (
    <div className="fixed inset-0 z-70 flex items-center justify-center bg-slate-900/65 p-4">
      <div className="w-full max-w-140 rounded-2xl border border-slate-200 bg-white shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
          <h4 className="text-base font-extrabold text-slate-900">
            Share post
          </h4>

          <button
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <IoClose size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-3 p-4">

          <textarea
            placeholder="Say something about this..."
            rows="3"
            maxLength="500"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="w-full resize-none rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#1877f2] focus:ring-2 focus:ring-[#1877f2]/20"
          />

          {/* Post Preview */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <div className="flex items-center gap-2">
              <img
                src={post.user.photo}
                className="h-8 w-8 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-bold">{post.user.name}</p>
                <p className="text-xs text-slate-500">
                  @{post.user.username}
                </p>
              </div>
            </div>

            <p className="mt-2 text-sm text-slate-800 whitespace-pre-wrap">
              {post.body}
            </p>

            {post.image && (
              <img
                src={post.image}
                className="mt-2 max-h-55 w-full rounded-lg object-cover"
              />
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 border-t border-slate-200 px-4 py-3">
          <button
            onClick={onClose}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            Cancel
          </button>

          <button
            disabled={isPending}
            onClick={mutate}
            className="rounded-lg bg-[#1877f2] px-4 py-2 text-sm font-bold text-white hover:bg-[#166fe5] disabled:opacity-60 cursor-pointer"
          >
            {isPending ? "Sharing..." : "Share now"}
          </button>
        </div>
      </div>
    </div>
  );
}