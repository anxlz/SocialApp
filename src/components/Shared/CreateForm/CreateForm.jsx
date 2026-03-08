import { Button, Spinner, Textarea } from "@heroui/react";
import { Controller, useForm } from "react-hook-form";
import { LuSend } from "react-icons/lu";
import { Bounce, toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useContext, useEffect, useRef, useState } from "react";
import { FaImage, FaSmile } from "react-icons/fa";
import EmojiPicker from "emoji-picker-react";
import { addNewPost } from "../../../Services/posts.service";
import { addNewComment, createReply } from "../../../Services/Comments.service";
import { AuthContext } from "./../../Context/AuthContext";

export default function CreateForm({ postId,commentId, queryKey, isPost = false, isReply = false, isProfile = false }) {
  const fieldName = isPost ? "body" : "content";

  const [showEmoji, setShowEmoji] = useState(false);
  const [preview, setPreview] = useState(null);

  const fileInputRef = useRef(null);
  const emojiRef = useRef(null);

  const { handleSubmit, control, reset, getValues, setValue, watch } = useForm({
    defaultValues: {
      [fieldName]: "",
      image: null,
    },
  });

  const { userInfo } = useContext(AuthContext);

  const textValue = watch(fieldName) || "";
  const charCount = textValue.length;

  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: handleCreate,
    onSuccess: function (data) {
      toast.success(data.data.message, {
        position: "top-right",
        autoClose: 3000,
        theme: "light",
        transition: Bounce,
      });

      reset();
      setPreview(null);
      setShowEmoji(false);

      queryClient.invalidateQueries({ queryKey: queryKey });
    },
    onError: function (error) {
      toast.error(error.message, {
        position: "top-right",
        autoClose: 5000,
        theme: "light",
        transition: Bounce,
      });
      setShowEmoji(false);
    },
  });

  async function handleCreate(data) {
    if (!data[fieldName] && !data.image) {
      toast.error("Add text or image at least");
      return;
    }

    const formData = new FormData();

    if (data[fieldName]) {
      formData.append(fieldName, data[fieldName]);
    }

    if (data.image) {
      formData.append("image", data.image);
    }

    if (isPost) {
      return await addNewPost(formData);
    } 
    else if(isReply){      
      return await createReply(postId, commentId, formData);
    }
    else {
      return await addNewComment(postId, formData);
    }
  }

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (emojiRef.current && !emojiRef.current.contains(e.target)) {
        setShowEmoji(false);
      }
    }

    if (showEmoji) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showEmoji]);

  const onEmojiClick = (emojiData) => {
    setValue(fieldName, (getValues(fieldName) || "") + emojiData.emoji, {
      shouldDirty: true,
    });
  };
  return (
    <form
      onSubmit={handleSubmit(mutate, (formErrors) => {
        if (formErrors[fieldName]) {
          toast.error(formErrors[fieldName].message, {
            position: "top-right",
            autoClose: 3000,
            theme: "light",
            transition: Bounce,
          });
        }
      })}
      className={`
        ${isPost && !isProfile ? "w-full mx-auto p-4 sm:p-6 mt-0" : isReply ? "w-full p-2 sm:p-3": isProfile ? "w-full max-w-4xl mx-auto p-3 sm:p-4 mt-4" : "w-full p-3 sm:p-4 mt-4"}
        bg-white rounded-2xl shadow-md space-y-4
      `}
    >
      <div className="flex items-start gap-4">
        <img
          src={userInfo?.photo}
          alt="user"
          className={`rounded-full object-cover ${isPost? "w-12 h-12 sm:w-14 sm:h-14" : isReply? "w-8 h-8 sm:w-10 sm:h-10" : "w-10 h-10 sm:w-12 sm:h-12"} `}
        />

        <div className="flex-1">
          <p className={`${isPost? "text-sm sm:text-base" : isReply? "text-[10px] sm:text-xs" : "text-xs sm:text-sm"} font-semibold text-slate-800`}>{userInfo?.name}</p>
          <input
            type="file"
            accept="image/*"
            hidden
            ref={fileInputRef}
            onChange={(e) => {
              const file = e.target.files[0];

              if (file) {
                setValue("image", file);
                setPreview(URL.createObjectURL(file));
              }
            }}
          />

          <Controller
            name={fieldName}
            control={control}
            rules={{
              maxLength: { value: 255, message: "Max char 255" },
            }}
            render={({ field }) => (
              <Textarea
                {...field}
                minRows={isPost ? 3 : 2}
                className="mt-2 w-full text-sm sm:text-base"
                placeholder={
                  isPost ? "What's on your mind?" : isReply ? "Write a reply..." : "Write a comment..."
                }
                variant="flat"
                radius="lg"
              />
            )}
          />
        </div>
      </div>

      {/* Image Preview */}
      {preview && (
        <div className="relative mt-3 ml-18 w-fit">
          <img
            src={preview}
            alt="preview"
            className={`${isPost? "w-40 h-40 sm:w-44 sm:h-44" : isReply? "w-24 h-24 sm:w-32 sm:h-32" : "w-32 h-32 sm:w-40 sm:h-40"} object-cover rounded-lg border border-slate-200 shadow-sm`}
          />
          <button
            type="button"
            onClick={() => {
              setPreview(null);
              setValue("image", null);
              fileInputRef.current.value = null;
            }}
            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 text-xs flex items-center justify-center ring-2 ring-white cursor-pointer"
            aria-label="Remove image"
          >
            ✕
          </button>
        </div>
      )}

      <div className={`flex items-center justify-between gap-4 ${isPost? "pl-14 sm:pl-16" : isReply? "pl-10 sm:pl-12" : "pl-12 sm:pl-14"}`}>
        <div className="flex items-center gap-4 text-slate-500 ml-1.5">
         <div className={`${!isReply && "flex gap-2 sm:bg-slate-50 sm:hover:bg-slate-100 sm:px-3 sm:py-2 sm:rounded-md"} cursor-pointer`} onClick={() => fileInputRef.current.click()}>
           <FaImage
            size={isPost ? 20 : isReply ? 16 : 18}
            className="cursor-pointer hover:text-blue-500 transition"
            onClick={() => fileInputRef.current.click()}
            aria-hidden
          />
          {!isReply && <span className="hidden sm:inline text-sm">Add Image</span>}
         </div>
          <FaSmile
            size={isPost ? 20 : isReply ? 16 : 18}
            className="cursor-pointer hover:text-yellow-500 transition"
            onClick={() => setShowEmoji((prev) => !prev)}
            aria-hidden
          />
        </div>

        <div className="flex items-center gap-4">
          <span
            className={`text-xs font-medium ${
              charCount > 255 ? "text-red-500" : "text-slate-400"
            }`}
          >
            {charCount}/255
          </span>

          <Button
            type="submit"
            color="primary"
            size="sm"
            disabled={isPending}
            className="flex items-center gap-2 font-semibold px-3 py-2"
          >
            {isPending ? (
              <>
                <Spinner size="sm" color="white" />
                {isPost ? "Posting..." : isReply ? "Replying..." : "Commenting..."}
              </>
            ) : (
              <>
                <div className="flex items-center gap-2">
                  <LuSend size={16} />
                <span className="hidden sm:block text-sm">
                  {isPost ? "Post" : isReply ? "Reply" : "Comment"}
                </span>
                </div>
              </>
            )}
          </Button>
        </div>
      </div>

      {showEmoji && (
        <div className="hidden md:block pl-14 sm:pl-16">
          <div className="w-full max-w-xs rounded-lg border border-slate-100 bg-white shadow-sm">
            <EmojiPicker onEmojiClick={onEmojiClick} />
          </div>
        </div>
      )}
    </form>
  );
}
