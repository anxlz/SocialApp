import PostListing from "./../../components/Posts/PostListing";
import CreateForm from "../../components/Shared/CreateForm/CreateForm";
import { useContext } from "react";
import { AuthContext } from "../../components/Context/AuthContext";
import { useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { getUserProfile } from "../../Services/profile.service";
import ProfileHeader from "../../components/Shared/ProfileHeader/ProfileHeader";
import Loader from "../../components/Shared/Loader/Loader";

export default function Profile() {
  const { userInfo } = useContext(AuthContext);
  const { userId } = useParams();

  const isMyProfile = userInfo?.id === userId;

  const { data } = useQuery({
    queryKey: ["profile", userId],
    queryFn: () => getUserProfile(userId),
    enabled: !isMyProfile,
    select: (data) => data.data.data,
  });

  const profileData = isMyProfile
    ? userInfo
      ? { user: userInfo, isFollowing: false }
      : undefined
    : data;

    if(!profileData) return <Loader />

  return (
    <>
      <ProfileHeader profileData={profileData} isMyProfile={isMyProfile} />

      {isMyProfile && <CreateForm queryKey={["user-posts", userId]} isPost={true} isProfile={true} />}
      <PostListing isHome={false} />
    </>
  );
}
