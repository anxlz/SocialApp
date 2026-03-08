import { useState } from "react";
import FollowSuggestions from "../../components/Home/FollowSuggestions";
import HomeSidebar from "../../components/Home/HomeSidebar";
import PostListing from "../../components/Posts/PostListing";
import CreateForm from "../../components/Shared/CreateForm/CreateForm";
import { LuNewspaper, LuSparkles, LuUsers } from "react-icons/lu";
import { IoBookmarkOutline, IoEarthOutline } from "react-icons/io5";

export default function Home() {
  const [activeTab, setActiveTab] = useState("feed");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const btnActive = (tab) =>
    `flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-bold transition cursor-pointer
    ${
      activeTab === tab
        ? "bg-[#e7f3ff] text-[#1877f2]"
        : "bg-slate-50 text-slate-700 hover:bg-slate-100"
    }`;

  return (
    <div className="container mx-auto px-15 py-6">
      <div className="grid gap-4 grid-cols-1 lg:grid-cols-7">
        <div className="hidden h-fit space-y-3 xl:col-span-1 xl:block xl:sticky xl:top-22">
          <HomeSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>

        <div className="col-span-7 xl:col-span-4 space-y-6">
          <div class="rounded-2xl border border-slate-200 bg-white p-2 shadow-sm xl:hidden">
            <div class="grid grid-cols-2 gap-2">
              <button
                onClick={() => setActiveTab("feed")}
                className={btnActive("feed")}
              >
                <LuNewspaper size={18} />
                Feed
              </button>
              <button
                onClick={() => setActiveTab("myPosts")}
                className={`mt-1 ${btnActive("myPosts")}`}
              >
                <LuSparkles size={18} />
                My Posts
              </button>
              <button
                onClick={() => setActiveTab("community")}
                className={`mt-1 ${btnActive("community")}`}
              >
                <IoEarthOutline size={18} />
                Community
              </button>
              <button
                onClick={() => setActiveTab("saved")}
                className={`mt-1 ${btnActive("saved")}`}
              >
                <IoBookmarkOutline size={18} />
                Saved
              </button>
            </div>
          </div>
          <div class="space-y-3 xl:hidden">
            <button
              type="button"
              class="inline-flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left shadow-sm"
            >
              <span class="inline-flex items-center gap-2 text-sm font-bold text-slate-900">
                <LuUsers size={18} className="text-blue-500 shrink-0" />
                Suggested Friends
              </span>
              <span class="inline-flex items-center gap-2">
                <span
                  onClick={() => setShowSuggestions(!showSuggestions)}
                  class="text-xs font-bold text-[#1877f2] cursor-pointer"
                >
                  {showSuggestions ? "Hide" : "Show"}
                </span>
              </span>
            </button>
            {showSuggestions && <FollowSuggestions />}
          </div>
          <CreateForm queryKey={[activeTab]} isPost />
          <PostListing isHome activeTab={activeTab} />
        </div>

        <div className="xl:col-span-2 hidden xl:block">
          <FollowSuggestions />
        </div>
      </div>
    </div>
  );
}
