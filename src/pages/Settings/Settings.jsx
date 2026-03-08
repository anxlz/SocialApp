import { Input } from "@heroui/react";
import { useContext, useEffect, useRef, useState } from "react";
import { IoKeyOutline } from "react-icons/io5";
import {
  EyeFilledIcon,
  EyeSlashFilledIcon,
} from "../../components/Shared/EyeIcon/EyeIcon";
import AppButton from "../../components/Shared/AppButton/AppButton";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { changePassword } from "../../Services/auth.service";
import { Bounce, toast } from "react-toastify";
import ValidationMessage from "../../components/Shared/ValidationMessage/ValidationMessage";
import { useNavigate } from "react-router";
import { AuthContext } from "../../components/Context/AuthContext";

export default function Settings() {
  const [isVisiblePassword, setIsVisiblePassword] = useState(false);
  const [isVisibleNewPassword, setIsVisibleNewPassword] = useState(false);
  const [isVisibleConfirmNewPassword, setIsVisibleConfirmNewPassword] =
    useState(false);
  const toggleVisibilityPassword = () =>
    setIsVisiblePassword(!isVisiblePassword);
  const toggleVisibilityNewPassword = () =>
    setIsVisibleNewPassword(!isVisibleNewPassword);
  const toggleVisibilityConfirmNewPassword = () =>
    setIsVisibleConfirmNewPassword(!isVisibleConfirmNewPassword);

  const navigate = useNavigate();
  const { removeUserToken } = useContext(AuthContext);
  const QueryClient = useQueryClient();

  const timeoutRef = useRef(null);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
    mode: "onChange",
  });

  const newPassword = watch("newPassword");

  const { mutate, isPending } = useMutation({
    mutationFn: changePassword,
    onSuccess: function (data) {
      toast.success(data.data.message, {
        position: "top-right",
        autoClose: 3000,
        theme: "light",
        transition: Bounce,
      });
      reset();
      removeUserToken();
      QueryClient.clear;
      timeoutRef.current = setTimeout(() => {
        navigate("/login");
      }, 3000);
    },
    onError: function (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.response?.data?.errors ||
        error.message;
      toast.error(errorMessage, {
        position: "top-right",
        autoClose: 5000,
        theme: "light",
        transition: Bounce,
      });
    },
  });

  function onSubmit(data) {
    mutate({
      password: data.currentPassword,
      newPassword: data.newPassword,
    });
  }

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-2xl mt-5 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 mb-6">
          <div className="w-11 h-11 flex items-center justify-center bg-[#e7f3ff] text-[#1877f2] rounded-lg">
            <IoKeyOutline size={20} />
          </div>
          <div className="mt-3 sm:mt-0">
            <h2 className="text-xl sm:text-2xl font-semibold text-slate-900">
              Change Password
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Update your account password securely.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 gap-4"
        >
          {/* Current Password */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Current password
            </label>
            <Input
              className="w-full"
              size="md"
              radius="sm"
              endContent={
                <button
                  aria-label="toggle password visibility"
                  className="focus:outline-none cursor-pointer"
                  type="button"
                  onClick={toggleVisibilityPassword}
                >
                  {isVisiblePassword ? (
                    <EyeFilledIcon className="text-xl text-slate-400 pointer-events-none" />
                  ) : (
                    <EyeSlashFilledIcon className="text-xl text-slate-400 pointer-events-none" />
                  )}
                </button>
              }
              placeholder="Enter current password"
              type={isVisiblePassword ? "text" : "password"}
              variant="bordered"
              {...register("currentPassword", {
                required: {
                  value: true,
                  message: "Current password is required.",
                },
                pattern: {
                  value:
                    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/,
                  message:
                    "At least 8 characters with uppercase, lowercase, number, and special character.",
                },
              })}
            />
            <ValidationMessage field={errors.currentPassword} />
          </div>

          {/* New Password */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              New password
            </label>
            <Input
              className="w-full"
              size="md"
              radius="sm"
              endContent={
                <button
                  aria-label="toggle password visibility"
                  className="focus:outline-none cursor-pointer"
                  type="button"
                  onClick={toggleVisibilityNewPassword}
                >
                  {isVisibleNewPassword ? (
                    <EyeFilledIcon className="text-xl text-slate-400 pointer-events-none" />
                  ) : (
                    <EyeSlashFilledIcon className="text-xl text-slate-400 pointer-events-none" />
                  )}
                </button>
              }
              placeholder="Enter new password"
              type={isVisibleNewPassword ? "text" : "password"}
              variant="bordered"
              {...register("newPassword", {
                required: {
                  value: true,
                  message: "New password is required.",
                },
                pattern: {
                  value:
                    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/,
                  message:
                    "At least 8 characters with uppercase, lowercase, number, and special character.",
                },
              })}
            />
            <ValidationMessage field={errors.newPassword} />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Confirm new password
            </label>
            <Input
              className="w-full"
              size="md"
              radius="sm"
              endContent={
                <button
                  aria-label="toggle password visibility"
                  className="focus:outline-none cursor-pointer"
                  type="button"
                  onClick={toggleVisibilityConfirmNewPassword}
                >
                  {isVisibleConfirmNewPassword ? (
                    <EyeFilledIcon className="text-xl text-slate-400 pointer-events-none" />
                  ) : (
                    <EyeSlashFilledIcon className="text-xl text-slate-400 pointer-events-none" />
                  )}
                </button>
              }
              placeholder="Re-enter new password"
              type={isVisibleConfirmNewPassword ? "text" : "password"}
              variant="bordered"
              {...register("confirmNewPassword", {
                required: {
                  value: true,
                  message: "Please confirm your password.",
                },
                validate: (value) => {
                  return value === newPassword || "Passwords do not match";
                },
              })}
            />
            <ValidationMessage field={errors.confirmNewPassword} />
          </div>

          {/* Button */}
          <div className="pt-2 flex justify-end">
            <AppButton
              type={"submit"}
              isDisabled={isPending}
              bgColor={"bg-[#1e71df]"}
            >
              {isPending ? "Updating..." : "Update Password"}
            </AppButton>
          </div>
        </form>
      </div>
    </div>
  );
}
