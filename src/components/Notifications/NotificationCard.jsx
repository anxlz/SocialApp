import React from "react";
import { FiHeart } from "react-icons/fi";
import { TbMessageCircle } from "react-icons/tb";
import { useNavigate } from "react-router";
import { timeAgo } from "../../timeAgo";
import { LuRepeat2, LuUserPlus } from "react-icons/lu";
import { IoMdCheckmark } from "react-icons/io";
import { markNotificationAsRead } from "../../Services/notifications.service";
import {
  QueryClient,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import Loader from "../Shared/Loader/Loader";
import { Spinner } from "@heroui/react";

export default function NotificationCard({ notification }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  console.log(notification);
  const { actor, createdAt, entity, isRead, readAt, type, _id } =
    notification;
  const { name, photo, _id: actorId } = actor;

  const {mutate, isPending}=useMutation({
    mutationFn: () => markNotificationAsRead(_id),
    onSuccess: () => {
      queryClient.invalidateQueries(["notifications"]);
      queryClient.invalidateQueries(["unread-notification-count"]);
    },
  });

  return (
    <div
      onClick={() =>
        type !== "follow_user" ? navigate(`/post-details/${entity._id}`) : ""
      }
      className={`group relative flex gap-3 rounded-xl border p-3 transition sm:rounded-2xl sm:p-4 ${isRead ? "border-slate-200 bg-white hover:bg-slate-50" : "border-[#dbeafe] bg-[#edf4ff]"}`}
    >
      <div className="shrink-0">
        <button type="button" className="block cursor-pointer relative">
          <img
            alt={name}
            className="h-11 w-11 rounded-full object-cover cursor-pointer"
            src={photo}
            onClick={() => navigate(`/profile/${actorId}`)}
          />
          <span
            className={`absolute -bottom-2 -right-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-white ring-2 ring-white ${type === "comment_post" ? "text-[#1877f2]" : type === "like_post" ? "text-rose-500" : type === "share_post" ? "text-emerald-600" : type === "follow_user" ? "text-violet-600" : ""}`}
          >
            {type === "comment_post" ? (
              <TbMessageCircle />
            ) : type === "like_post" ? (
              <FiHeart />
            ) : type === "share_post" ? (
              <LuRepeat2 />
            ) : type === "follow_user" ? (
              <LuUserPlus />
            ) : (
              ""
            )}
          </span>
        </button>
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-start justify-between gap-1.5 sm:gap-2">
          <p className="text-sm leading-6 text-slate-800">
            <button
              type="button"
              className="font-extrabold hover:text-[#1877f2] hover:underline cursor-pointer"
              onClick={() => navigate(`/profile/${actorId}`)}
            >
              {name}
            </button>{" "}
            {type === "comment_post"
              ? "commented on your post"
              : type === "like_post"
                ? "liked your post"
                : type === "share_post"
                  ? "shared your post"
                  : type === "follow_user"
                    ? "followed you"
                    : ""}
          </p>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="text-xs font-semibold text-slate-500">
              {timeAgo(createdAt)}
            </span>
          </div>
        </div>
        <p class="mt-0.5 text-sm text-slate-600">
          {type === "follow_user"
            ? entity.name
            : entity.content || entity.topComment?.content}
        </p>
        <div className="mt-2 flex items-center gap-2">
          {isRead ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
              <IoMdCheckmark />
              Read{" "}
              <span className="text-xs font-semibold text-slate-500">
                from {timeAgo(readAt)}
              </span>
            </span>
          ) : (
            <button
              onClick={(e) => {
                e.stopPropagation()
                mutate()
              }}
              class="inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1 text-xs font-bold text-[#1877f2] ring-1 ring-[#dbeafe] transition hover:bg-[#e7f3ff] cursor-pointer"
            >
              {isPending? <Spinner size="sm" /> :<IoMdCheckmark />}
              Mark as read
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
