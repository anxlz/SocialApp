import { useState } from "react";
import NotificationCard from "../../components/Notifications/NotificationCard";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getAllNotifications,
  getUnreadNotificationCount,
  markAllNotificationAsRead,
} from "../../Services/notifications.service";
import Loader from "../../components/Shared/Loader/Loader";
import { LuCheckCheck } from "react-icons/lu";
import { Spinner } from "@heroui/react";

export default function Notifications() {
  const queryClient = useQueryClient();
  const [activeNotificationButton, setActiveNotificationButton] =
    useState("All");

  const { data, isLoading } = useQuery({
    queryKey: ["notifications"],
    queryFn: getAllNotifications,
    select: (data) => data.data.data.notifications,
  });
  const dataUnread = data?.filter(
    (notification) => notification.isRead == false,
  );

  const { data: unreadCount, isLoading: countLoading } = useQuery({
    queryKey: ["unread-notification-count"],
    queryFn: getUnreadNotificationCount,
    select: (data) => data.data.data.unreadCount,
  });

  const { mutate, isPending } = useMutation({
    mutationFn: markAllNotificationAsRead,
    onSuccess: () => {
      queryClient.invalidateQueries(["notifications"]);
      queryClient.invalidateQueries(["unread-notification-count"]);
    },
  });

  {
    isLoading && <Loader />;
  }

  return (
    <div className="max-w-7xl mx-auto rounded-xl border border-slate-200 bg-white shadow-sm sm:rounded-2xl my-5">
      <div className="border-b border-slate-200 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-black text-slate-900 sm:text-2xl">
              Notifications
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Realtime updates for likes, comments, shares, and follows.
            </p>
          </div>
          <button
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto cursor-pointer"
            disabled={unreadCount === 0}
            onClick={mutate}
          >
            {isPending ? (
              <Spinner color="defult" size="sm" />
            ) : (
              <LuCheckCheck />
            )}
            Mark all as read
          </button>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:flex sm:items-center">
          <button
            type="button"
            onClick={() => setActiveNotificationButton("All")}
            className={`${activeNotificationButton === "All" ? "bg-[#1877f2] text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"} rounded-full px-4 py-1.5 text-sm font-bold transition cursor-pointer`}
          >
            All
          </button>
          <button
            type="button"
            onClick={() => setActiveNotificationButton("Unread")}
            className={`${activeNotificationButton === "Unread" ? "bg-[#1877f2] text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"} ${unreadCount !== 0 && "inline-flex items-center justify-center gap-2"} rounded-full px-4 py-1.5 text-sm font-bold transition cursor-pointer`}
          >
            Unread{" "}
            {!countLoading && unreadCount !== 0 && (
              <span
                class={`rounded-full px-2 py-0.5 text-xs ${activeNotificationButton === "Unread" ? "bg-white/25 text-white" : "bg-white text-[#1877f2]"} `}
              >
                {unreadCount}
              </span>
            )}
          </button>
        </div>
      </div>
      <div className="space-y-2 p-3 sm:p-4">
        {isLoading ? (
          <Loader />
        ) : unreadCount === 0 && activeNotificationButton === "Unread" ? (
          <div class="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center">
            <p class="text-sm font-semibold text-slate-500">
              No unread notifications yet.
            </p>
          </div>
        ) : activeNotificationButton === "Unread" ? (
          dataUnread?.map((notification) => (
            <NotificationCard
              key={notification._id}
              notification={notification}
            />
          ))
        ) : (
          ""
        )}
        {activeNotificationButton === "All" && data?.length === 0 ?
        <div class="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center">
            <p class="text-sm font-semibold text-slate-500">
              No notifications yet.
            </p>
          </div>: activeNotificationButton === "All"?
          data?.map((notification) => (
            <NotificationCard
              key={notification._id}
              notification={notification}
            />
          )):""}
      </div>
    </div>
  );
}
