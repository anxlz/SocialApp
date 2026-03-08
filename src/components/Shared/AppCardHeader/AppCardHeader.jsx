import { timeAgo } from "../../../timeAgo";
import { CardHeader } from "@heroui/react";
import { useEffect, useRef, useState } from "react";
import { HiDotsHorizontal } from "react-icons/hi";
import { Link } from "react-router";
import { FiBookmark } from "react-icons/fi";
import { MdOutlineEdit } from "react-icons/md";
import { RiDeleteBinLine } from "react-icons/ri";

export default function AppCardHeader({
  user,
  isPost = false,
  onEdit,
  onDelete,
  canEdit,
  canDelete,
  isBookmarked,
  onBookmark,
  isCommentReply = false
}) {
  const { name, photo, createdAt, _id } = user;
  

  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <CardHeader className={`relative flex items-center justify-between gap-3 ${isPost ? "px-4 py-3" : "p-0"}`}>
      <div className="flex items-center gap-3">
        <Link to={`/profile/${_id}`}>
          <img
            alt={name}
            src={photo}
            className={`${isPost ? "w-14 h-14 sm:w-16 sm:h-16" : isCommentReply ? "w-5 h-5 sm:w-8 sm:h-8" : "w-8 h-8 sm:w-10 sm:h-10"} rounded-full object-cover shadow-sm ring-1 ring-white`}
          />
        </Link>

        <div className="flex flex-col min-w-0">
          <h3
            className={`${isPost ? "text-base sm:text-lg md:text-xl" : isCommentReply ? "text-xs sm:text-sm" : "text-sm sm:text-base"} font-semibold text-slate-900 truncate`}
          >
            <Link to={`/profile/${_id}`} className="hover:underline">
              {name}
            </Link>
          </h3>
          <time className="text-xs sm:text-sm text-slate-500 truncate">
            {timeAgo(createdAt)}
          </time>
        </div>
      </div>

      {(isPost || canEdit || canDelete) && (
        <div ref={menuRef} className="relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-haspopup="true"
            aria-expanded={isOpen}
            aria-label="Open menu"
            className="p-2 rounded-full hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 cursor-pointer"
          >
            <HiDotsHorizontal color="gray" fontSize={isPost ? 20 : 16} />
          </button>

          {isOpen && (
            <div className="absolute right-0 top-full mt-2 w-44 bg-white shadow-lg rounded-lg z-50 ring-1 ring-slate-100 overflow-hidden">
              {isPost && (
                <button
                  type="button"
                  onClick={()=>{
                    setIsOpen(false)
                    onBookmark?.()
                  }}
                  className={`flex gap-3 items-center w-full text-left px-4 py-3 hover:bg-slate-50 text-sm ${isBookmarked ? "text-blue-600" : "text-slate-700"} cursor-pointer`}
                >
                  <FiBookmark className={`text-lg ${isBookmarked ? "text-blue-600" : "text-slate-500"} `} />
                  <span>{isBookmarked ? "Unsave Post" : "Save Post"}</span>
                </button>
              )}

              {canEdit && (
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    onEdit?.();
                  }}
                  className="flex gap-3 items-center w-full text-left px-4 py-3 hover:bg-slate-50 text-sm text-slate-700 cursor-pointer"
                >
                  <MdOutlineEdit className="text-lg" />
                  <span>Edit {isPost ? "Post" : "Comment"}</span>
                </button>
              )}

              {canDelete && (
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    onDelete?.();
                  }}
                  className="flex gap-3 items-center w-full text-left px-4 py-3 hover:bg-slate-50 text-sm text-red-600 cursor-pointer"
                >
                  <RiDeleteBinLine className="text-lg" />
                  <span>Delete {isPost ? "Post" : "Comment"}</span>
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </CardHeader>
  );
}
