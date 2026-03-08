import { useQuery } from "@tanstack/react-query";
import { getAllPosts, getHomeFeed } from "../../Services/posts.service";
import { getBookmarks, getUserPosts } from "../../Services/profile.service";
import { useParams } from "react-router";
import { useContext, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import PostCard from "./PostCard";
import Loader from "../Shared/Loader/Loader";
import Error from "../Shared/Error/Error";
import { FiBookmark, FiFileText } from "react-icons/fi";
import { TabButton } from "../Shared/TabButton/TabButton";

export default function PostListing({ isHome = false, activeTab }) {
  const { userInfo } = useContext(AuthContext);
  const { userId } = useParams();

  const isMyProfile = userId === userInfo?.id;

  const [profileTab, setProfileTab] = useState("posts");

  const fetchPosts = () => {
    if (isHome) {
      switch (activeTab) {
        case "feed":
          return getHomeFeed();
        case "myPosts":
          return getUserPosts(userInfo.id);
        case "community":
          return getAllPosts();
        case "saved":
          return getBookmarks();
        default:
          return getHomeFeed();
      }
    }

    if (profileTab === "posts") {
      return getUserPosts(userId);
    } else {
      return getBookmarks();
    }
  };

  const { data, isLoading, error, isError } = useQuery({
    queryKey: isHome
      ? ["home-posts", activeTab]
      : ["profile-posts", userId, profileTab],
    queryFn: fetchPosts,
    select: (res) => {
      if (isHome && activeTab !== "saved") {
        return res.data.data.posts;
      }
      if (activeTab === "saved") { 
        return res.data.data.bookmarks;
      }

      if (profileTab === "posts") {
        return res.data.data.posts;
      } else {
        return res.data.data.bookmarks;
      }
    },
    enabled: isHome ? !!activeTab : !!userId,
  });

  if (isLoading) return <Loader />;

  if (isError) {
    return (
      <Error
        error={error.response ? error.response.data.message : error.message}
      />
    );
  }

  return (
    <div className={`w-full pb-12 max-w-4xl mx-auto space-y-6`}>
      
      {!isHome && isMyProfile && (
        <div className="bg-white rounded-2xl px-4 py-3 shadow-sm mt-6 flex items-center justify-between">
          <div className="flex gap-3">
            <TabButton
            active={profileTab === "posts"}
            onClick={() => setProfileTab("posts")}
            icon={<FiFileText size={18} />}
            label="My Posts"
          />

          <TabButton
            active={profileTab === "saved"}
            onClick={() => setProfileTab("saved")}
            icon={<FiBookmark size={18} />}
            label="Saved"
          />
          </div>
          <div className="text-sm text-slate-500 mr-3">{profileTab === "posts" ? `${data?.length || 0} posts` : `${data?.length || 0} saved`}</div>
        </div>
      )}

      {data && data?.length > 0 ? (
        data?.map((post) => (
          <PostCard key={post.id} post={post} />
        ))
      ) : (
        <div className="text-center text-slate-500 py-6 bg-white rounded-xl">
          No posts yet.
        </div>
      )}
    </div>
  );
}