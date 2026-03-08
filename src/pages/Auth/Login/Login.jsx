import { useContext, useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Input } from "@heroui/react";
import { Link, useNavigate } from "react-router";
import "@fontsource/baloo-2";
import { useForm } from "react-hook-form";
import ValidationMessage from "../../../components/Shared/ValidationMessage/ValidationMessage";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { loginSchema } from "./../../../Schema/login.schema";
import AppButton from "../../../components/Shared/AppButton/AppButton";
import AuthSidePanel from "../../../components/Shared/AuthSidePanel/AuthSidePanel";
import { Bounce, toast } from "react-toastify";
import { AuthContext } from "../../../components/Context/AuthContext";
import { IoKeyOutline } from "react-icons/io5";
import { FaRegUser } from "react-icons/fa";
import {
  EyeFilledIcon,
  EyeSlashFilledIcon,
} from "../../../components/Shared/EyeIcon/EyeIcon";

export default function Login() {
  const navigate = useNavigate();
  const { saveUserToken } = useContext(AuthContext);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
  } = useForm({
    defaultValues: {
      emailOrUsername: "",
      password: "",
    },
    mode: "onChange",
    resolver: zodResolver(loginSchema),
  });

  // visible & unVisible password
  const [isVisiblePassword, setIsVisiblePassword] = useState(false);
  const toggleVisibilityPassword = () =>
    setIsVisiblePassword(!isVisiblePassword);

  async function submitForm(data) {
    console.log("submitted", data);
    try {
      const payload = data.emailOrUsername.includes("@")
        ? { email: data.emailOrUsername, password: data.password }
        : { username: data.emailOrUsername, password: data.password };
      const res = await axios.post(
        "https://route-posts.routemisr.com/users/signin",
        payload,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      toast.success("Logged In Successfully 🎉", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
        onClose: () => navigate("/"),
      });
      saveUserToken(res.data.data.token);
    } catch (error) {
      const errorMessage =
        error.response?.data?.error || error.response?.data?.message;

      toast.error(errorMessage, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
    }
  }

  return (
    <>
      <AuthSidePanel />
      <div className="w-full md:w-1/2 bg-linear-to-br from-[#8ec7ff] to-[#1877f2] md:rounded-l-[100px] flex items-center justify-center px-6 py-10">
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-md md:max-w-lg bg-white rounded-3xl shadow-lg border border-slate-100 p-8 sm:p-10"
          role="main"
        >
          {/* Header */}
          <div className="text-center mb-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Log in ✨
            </h2>
            <p className="text-sm sm:text-base text-slate-500 mt-2">
              Welcome back — sign in to continue to your feed.
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit(submitForm)}
            noValidate
            className="space-y-4"
          >
            {/* email */}
            <Input
              type="text"
              placeholder="Email or username"
              startContent={
                <FaRegUser className="text-lg text-default-400 pointer-events-none shrink-0" />
              }
              variant="flat"
              labelPlacement="inside"
              className="bg-white"
              {...register("emailOrUsername")}
            />
            <ValidationMessage field={errors.emailOrUsername} />
            {/* password */}
            <Input
              type={isVisiblePassword ? "text" : "password"}
              placeholder="Password"
              startContent={
                <IoKeyOutline className="text-lg text-default-400 pointer-events-none shrink-0" />
              }
              endContent={
                <button
                  aria-label="toggle password visibility"
                  className="focus:outline-solid outline-transparent cursor-pointer"
                  type="button"
                  onClick={toggleVisibilityPassword}
                >
                  {isVisiblePassword ? (
                    <EyeFilledIcon className="text-xl pointer-events-none" />
                  ) : (
                    <EyeSlashFilledIcon className="text-xl pointer-events-none" />
                  )}
                </button>
              }
              variant="flat"
              labelPlacement="inside"
              {...register("password")}
            />
            <ValidationMessage field={errors.password} />

            {/* Button */}
            <AppButton
              type={"submit"}
              isDisabled={!isValid}
              isLoading={isSubmitting}
              bgColor={"bg-[#1e71df]"}
            >
              Log in
            </AppButton>
          </form>
          {/* Footer */}
          <p className="text-center text-sm text-slate-500 mt-4">
            No account?{" "}
            <Link
              to="/register"
              className="text-[#1e71df] font-medium hover:underline"
            >
              Create one
            </Link>
          </p>
        </motion.div>
      </div>
    </>
  );
}
