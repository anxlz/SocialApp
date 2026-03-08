import React, { useState } from "react";
import Loader from "../Loader/Loader";
import { IoCameraOutline } from "react-icons/io5";
import StatBox from "../StatBox/StatBox";
import { FiArrowLeft, FiUserMinus, FiUserPlus } from "react-icons/fi";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  toggleFollowUser,
  uploadProfilePhoto,
} from "../../../Services/profile.service";
import { toast } from "react-toastify";
import { Spinner } from "@heroui/react";
import ImageModal from "../ImageModal/ImageModal";
import { useNavigate } from "react-router";

export default function ProfileHeader({ profileData, isMyProfile }) {
  const { isFollowing, user } = profileData;

  const [previewImage, setPreviewImage] = useState(null);

  const queryClient = useQueryClient();

  const navigate = useNavigate()

  const { mutate: uploadPhoto, isPending } = useMutation({
    mutationFn: uploadProfilePhoto,
    onSuccess: (data) => {
      toast.success(data.data.message);
      queryClient.invalidateQueries({ queryKey: ["user-profile"] });
    },
    onError: (error) => {
      toast.error(error.response.data.message);
    },
  });

  const toggleFollow = useMutation({
    mutationFn: () => toggleFollowUser(user.id),
    onSuccess: () => {
      toast.success(
        `${profileData.user.name} ${isFollowing ? "unfollowed" : "followed"} successfully`,
      );
      queryClient.invalidateQueries({ queryKey: ["profile", user.id] });
      queryClient.invalidateQueries({ queryKey: ["user-profile"] });
    },
    onError: (error) => {
      toast.error(error.response.data.message);
    },
  });

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("photo", file);

    uploadPhoto(formData);
  };

  if (!profileData) return <Loader />;

  return (
    <>
      <section className={`w-full ${!isMyProfile && "mb-5"}`}>
        {!isMyProfile && (
        <button onClick={()=> navigate(-1)} className="inline-flex items-center gap-2 text-slate-700 hover:text-blue-600 transition bg-slate-50 px-3 py-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-200 ml-57 my-5 cursor-pointer">
          <FiArrowLeft />
          Back
        </button>
      )}
        <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl bg-white shadow-lg border border-slate-100">
          <div className="relative h-44 sm:h-56 lg:h-64 bg-linear-to-r from-[#8ec7ff] to-[#1877f2] group">
            {user?.cover && (
              <img
                src={user.cover}
                alt="cover"
                onClick={() => setPreviewImage(user?.cover)}
                className="absolute inset-0 w-full h-full object-cover cursor-pointer"
              />
            )}

            <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-black/30 to-transparent" />

            {isMyProfile && (
              <label className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 cursor-pointer flex items-center gap-2 rounded-md bg-black/60 px-3 py-2 text-sm text-white transition">
                <IoCameraOutline size={16} />
                Change Cover
                <input type="file" className="hidden" accept="image/*" />
              </label>
            )}
          </div>

          <div className="relative -mt-14 px-4 pb-8 sm:-mt-20 sm:px-8">
            <div className="mx-auto max-w-5xl rounded-2xl bg-white p-6 shadow-sm backdrop-blur-sm">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center gap-5">
                  <div className="relative shrink-0 group cursor-pointer">
                    <img
                      src={user?.photo}
                      alt={user?.name}
                      onClick={() => setPreviewImage(user?.photo)}
                      className="h-28 w-28 rounded-full border-4 border-white object-cover shadow-lg cursor-pointer"
                    />

                    {isMyProfile && (
                      <label className="absolute bottom-1 right-1 opacity-0 group-hover:opacity-100 translate-y-1/4 translate-x-1/4 flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-white shadow-md hover:bg-blue-700 transition cursor-pointer">
                        <IoCameraOutline size={20} />
                        <input
                          type="file"
                          className="hidden"
                          accept="image/*"
                          onChange={handlePhotoChange}
                        />
                      </label>
                    )}
                    {isPending && (
                      <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40">
                        <Spinner />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0">
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 leading-tight truncate">
                      {user?.name}
                    </h2>
                    <p className="mt-1 text-sm sm:text-base font-medium text-slate-500 truncate">
                      @{user?.username ? user.username : "user"}
                    </p>
                  </div>
                </div>

                {isMyProfile ? (
                  <div className="mt-4 grid w-full grid-cols-3 gap-4 sm:mt-0 sm:w-auto">
                    <StatBox label="Followers" value={user?.followersCount} />
                    <StatBox label="Following" value={user?.followingCount} />
                    <StatBox label="Bookmarks" value={user?.bookmarksCount} />
                  </div>
                ) : (
                  <div className="mt-4 flex items-center sm:mt-0">
                    <button
                      onClick={() => toggleFollow.mutate()}
                      className="flex items-center gap-3 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-blue-700 transition cursor-pointer"
                    >
                      {isFollowing ? (
                        <div className="flex items-center gap-2">
                          {toggleFollow.isPending ? (
                            <Spinner size="sm" color="white" />
                          ) : (
                            <FiUserMinus />
                          )}
                          Unfollow
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          {toggleFollow.isPending ? (
                            <Spinner size="sm" color="white" />
                          ) : (
                            <FiUserPlus />
                          )}
                          Follow
                        </div>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        <ImageModal
          image={previewImage}
          onClose={() => setPreviewImage(null)}
        />
      </section>
    </>
  );
}
