import React from "react";
import { IoBookmarkOutline, IoEarthOutline } from "react-icons/io5";
import { LuNewspaper, LuSparkles } from "react-icons/lu";

export default function HomeSidebar({ activeTab, setActiveTab }) {
  const btnActive = (tab) =>
    `flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-bold transition cursor-pointer
    ${
      activeTab === tab
        ? "bg-[#e7f3ff] text-[#1877f2]"
        : "text-slate-700 hover:bg-slate-100"
    }`;
  return (
    <aside className="hidden h-fit space-y-3 xl:sticky xl:top-22 xl:block">
      <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
        <button onClick={()=> setActiveTab('feed')} className={btnActive('feed')}>
          <LuNewspaper size={18} />
          Feed
        </button>
        <button onClick={()=> setActiveTab('myPosts')} className={`mt-1 ${btnActive('myPosts')}`}>
          <LuSparkles size={18} />
          My Posts
        </button>
        <button onClick={()=> setActiveTab('community')} className={`mt-1 ${btnActive('community')}`}>
          <IoEarthOutline size={18} />
          Community
        </button>
        <button onClick={()=> setActiveTab('saved')} className={`mt-1 ${btnActive('saved')}`}>
          <IoBookmarkOutline size={18} />
          Saved
        </button>
      </div>
    </aside>
  );
}
