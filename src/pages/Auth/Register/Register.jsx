import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Input, RadioGroup, Radio, Alert } from "@heroui/react";
import { Link, useNavigate } from "react-router";
import "@fontsource/baloo-2";
import { Controller, useForm } from "react-hook-form";
import ValidationMessage from "../../../components/Shared/ValidationMessage/ValidationMessage";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { registerSchema } from "../../../Schema/register.schema";
import AppButton from "../../../components/Shared/AppButton/AppButton";
import AuthSidePanel from "../../../components/Shared/AuthSidePanel/AuthSidePanel";
import { Bounce, toast } from "react-toastify";
import { MdOutlineAlternateEmail } from "react-icons/md";
import { FaRegUser } from "react-icons/fa";
import { IoCalendarClearOutline, IoKeyOutline } from "react-icons/io5";
import {
  EyeFilledIcon,
  EyeSlashFilledIcon,
} from "../../../components/Shared/EyeIcon/EyeIcon";

export default function Register() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
    control,
  } = useForm({
    defaultValues: {
      name: "",
      username: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "",
    },
    mode: "onChange",
    resolver: zodResolver(registerSchema),
  });

  // visible & unVisible password
  const [isVisiblePassword, setIsVisiblePassword] = useState(false);
  const toggleVisibilityPassword = () =>
    setIsVisiblePassword(!isVisiblePassword);

  const [isVisibleRePassword, setIsVisibleRePassword] = useState(false);
  const toggleVisibilityRePassword = () =>
    setIsVisibleRePassword(!isVisibleRePassword);

  async function submitForm(data) {
    console.log("submitted", data);
    try {
      const res = await axios.post(
        "https://route-posts.routemisr.com/users/signup",
        data,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      console.log(res);
      toast.success("Registered Successfully 🎉", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
        onClose: () => navigate("/login"),
      });
    } catch (error) {
      const errorMessage = error.response?.data?.error;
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
              Create Account ✨
            </h2>
            <p className="text-sm sm:text-base text-slate-500 mt-2">
              Create your account to start sharing and connecting.
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit(submitForm)}
            noValidate
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Input
                  type="text"
                  placeholder="Full name"
                  startContent={
                    <FaRegUser className="text-lg text-default-400 pointer-events-none shrink-0" />
                  }
                  variant="flat"
                  labelPlacement="inside"
                  className="w-full"
                  {...register("name")}
                />
                <ValidationMessage field={errors.name} />
              </div>

              <div>
                <Input
                  type="text"
                  placeholder="Username (optional)"
                  startContent={
                    <MdOutlineAlternateEmail className="text-xl text-default-400 pointer-events-none shrink-0" />
                  }
                  variant="flat"
                  labelPlacement="inside"
                  className="w-full"
                  {...register("username")}
                />
                <ValidationMessage field={errors.username} />
              </div>
            </div>

            <div className="sm:col-span-2">
              <Input
                type="email"
                placeholder="Email address"
                startContent={
                  <MdOutlineAlternateEmail className="text-xl text-default-400 pointer-events-none shrink-0" />
                }
                variant="flat"
                labelPlacement="inside"
                className="w-full"
                {...register("email")}
              />
              <ValidationMessage field={errors.email} />
            </div>

            <div>
              <Input
                type={isVisiblePassword ? "text" : "password"}
                placeholder="Password"
                startContent={
                  <IoKeyOutline className="text-lg text-default-400 pointer-events-none shrink-0" />
                }
                endContent={
                  <button
                    aria-label="toggle password visibility"
                    className="focus:outline-none cursor-pointer"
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
                className="w-full"
                {...register("password")}
              />
              <ValidationMessage field={errors.password} />
            </div>

            <div>
              <Input
                type={isVisibleRePassword ? "text" : "password"}
                placeholder="Confirm password"
                startContent={
                  <IoKeyOutline className="text-lg text-default-400 pointer-events-none shrink-0" />
                }
                endContent={
                  <button
                    aria-label="toggle password visibility"
                    className="focus:outline-none cursor-pointer"
                    type="button"
                    onClick={toggleVisibilityRePassword}
                  >
                    {isVisibleRePassword ? (
                      <EyeFilledIcon className="text-xl pointer-events-none" />
                    ) : (
                      <EyeSlashFilledIcon className="text-xl pointer-events-none" />
                    )}
                  </button>
                }
                variant="flat"
                labelPlacement="inside"
                className="w-full"
                {...register("rePassword")}
              />
              <ValidationMessage field={errors.rePassword} />
            </div>

            <div>
              <Input
                type="date"
                label="Date of Birth"
                startContent={
                  <IoCalendarClearOutline className="text-lg text-default-400 pointer-events-none shrink-0" />
                }
                variant="flat"
                labelPlacement="inside"
                className="w-full"
                {...register("dateOfBirth")}
              />
              <ValidationMessage field={errors.dateOfBirth} />
            </div>

            <div>
              <Controller
                control={control}
                name="gender"
                render={({ field }) => (
                  <RadioGroup
                    color="primary"
                    label="Gender"
                    orientation="horizontal"
                    {...field}
                  >
                    <Radio value="male">Male</Radio>
                    <Radio value="female">Female</Radio>
                  </RadioGroup>
                )}
              />
              <ValidationMessage field={errors.gender} />
            </div>

            <div className="sm:col-span-2 flex justify-end mt-2">
              <AppButton
                type={"submit"}
                isDisabled={!isValid}
                isLoading={isSubmitting}
                bgColor={"bg-[#1e71df]"}
              >
                Create Account
              </AppButton>
            </div>
          </form>
          {/* Footer */}
          <p className="text-center text-sm text-slate-500 mt-4">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-[#1e71df] font-medium hover:underline"
            >
              Login
            </Link>
          </p>
        </motion.div>
      </div>
    </>
  );
}
