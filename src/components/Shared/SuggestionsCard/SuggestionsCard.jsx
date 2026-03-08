import { Link } from "react-router";
import { FiUserPlus } from "react-icons/fi";
import { Spinner } from "@heroui/react";

export default function SuggestionsCard({
  user,
  toggleFollow,
  variant = "sidebar",
}) {
  const { _id, name, photo, username, mutualFollowersCount, followersCount } =
    user;

  const isGrid = variant === "grid";

  return (
    <div
      className={`
        flex flex-col gap-3 border border-slate-200 rounded-xl transition bg-white
        ${isGrid ? "hover:shadow-md p-3" : "hover:bg-slate-50 p-2.5"}
      `}
    >
      <div className="flex items-center justify-between gap-3">
        <Link to={`/profile/${_id}`} className="flex items-center gap-3">
          <img
            src={photo}
            alt={name}
            className={`
              rounded-full object-cover
              ${isGrid ? "w-14 h-14" : "w-10 h-10 ring-1 ring-slate-200"}
            `}
          />

          <div>
            <div className="font-semibold text-slate-800">{name}</div>
            <div className="text-sm text-slate-500">@{username || "user"}</div>
          </div>
        </Link>

        <button
          onClick={() => toggleFollow.mutate(_id)}
          className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition disabled:opacity-60 bg-[#e7f3ff] text-[#1877f2] hover:bg-[#d8ebff] cursor-pointer"
        >
          {toggleFollow.isPending && toggleFollow.variables === _id ? (
            <Spinner size="sm" />
          ) : (
            <>
              <FiUserPlus />
              Follow
            </>
          )}
        </button>
      </div>

      <div className="mt-0 flex items-center gap-2 text-[11px] font-semibold text-slate-500">
        <span className="rounded-full bg-slate-100 px-2 py-0.5">
          {followersCount} followers
        </span>
        <span className="rounded-full bg-[#edf4ff] px-2 py-0.5 text-[#1877f2]">
          {mutualFollowersCount} mutual
        </span>
      </div>
    </div>
  );
}
