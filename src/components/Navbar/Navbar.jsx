import {
  Navbar as HeroUiNavbar,
  NavbarBrand,
  NavbarContent,
  DropdownItem,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  Avatar,
  Divider,
  NavbarItem,
} from "@heroui/react";
import { useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { AuthContext } from "../Context/AuthContext";
import { FaRegUser } from "react-icons/fa";
import { IoSettingsOutline } from "react-icons/io5";
import { AiOutlineHome } from "react-icons/ai";
import { LuUser } from "react-icons/lu";
import { IoMdNotificationsOutline } from "react-icons/io";
import { useQuery } from "@tanstack/react-query";
import { getUnreadNotificationCount } from "../../Services/notifications.service";

const navLinkClass = ({ isActive }) =>
  `
  flex gap-1.5 items-center px-3 py-2 rounded-xl text-sm font-bold transition
  ${
    isActive
      ? "text-[#1877f2] bg-[#e7f3ff]"
      : "text-slate-600 hover:text-black hover:bg-slate-100"
  }
`;

export default function Navbar() {
  const { removeUserToken, userInfo } = useContext(AuthContext);

  const navigate = useNavigate();

  function logoutHandler() {
    removeUserToken();
    navigate("/login");
  }

  const { data: unreadCount } = useQuery({
    queryKey: ["unread-notification-count"],
    queryFn: getUnreadNotificationCount,
    select: (data) => data.data.data.unreadCount,
  });

  return (
    <HeroUiNavbar className="sticky top-0 z-40 border-b border-slate-100 bg-white">
      <div className="w-full max-w-full mx-auto px-0">
        <div className="flex items-center justify-between h-16">
          <NavbarBrand as={Link} to={"/"} className="flex items-center gap-3">
            <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-linear-to-br from-[#8ec7ff] to-[#1877f2] text-white font-extrabold shadow-sm">
              P
            </div>
            <span className="hidden md:block font-extrabold text-lg tracking-wide">POSTY</span>
          </NavbarBrand>
          <NavbarContent
            className="flex gap-1 md:gap-4 bg-slate-50 px-2 rounded-2xl border border-slate-200 h-auto py-1"
            justify="center"
          >
            <NavbarItem>
              <NavLink className={navLinkClass} color="foreground" to={"/"} end>
                <AiOutlineHome size={18} />
                <div className="hidden md:block">Feed</div>
              </NavLink>
            </NavbarItem>
            <NavbarItem>
              <NavLink
                className={navLinkClass}
                color="foreground"
                to={`/Profile/${userInfo?.id}`}
              >
                <LuUser size={18} />
                <div className="hidden md:block">Profile</div>
              </NavLink>
            </NavbarItem>
            <NavbarItem>
              <NavLink
                className={navLinkClass}
                color="foreground"
                to="/notifications"
              >
                <div className="relative">
                  <IoMdNotificationsOutline size={20} />
                {unreadCount !== 0 && <span class="absolute -right-2 -top-2 inline-flex min-w-4 items-center justify-center rounded-full bg-[#ef4444] px-1 text-[10px] font-black leading-4 text-white">
                  {unreadCount}
                </span>}
                </div>
                <div className="hidden md:block">Notifications</div>
              </NavLink>
            </NavbarItem>
          </NavbarContent>

          <NavbarContent
            as="div"
            justify="end"
            className="flex items-center gap-4"
          >
            <Dropdown placement="bottom-end">
              <DropdownTrigger>
                <Avatar
                  isBordered
                  as="button"
                  aria-label="Open profile menu"
                  className="transition-transform cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 rounded-full"
                  color="primary"
                  size="sm"
                  src={userInfo?.photo}
                />
              </DropdownTrigger>

              <DropdownMenu
                aria-label="Profile Actions"
                variant="flat"
                className="min-w-55"
              >
                <DropdownItem
                  key="profile"
                  className="flex flex-col gap-1 px-4 py-3"
                >
                  <p className="text-xs text-slate-500">Signed in as</p>
                  <p className="text-sm font-semibold text-slate-900 truncate">
                    {userInfo?.email}
                  </p>
                  <Divider />
                </DropdownItem>

                <DropdownItem
                  key="myProfile"
                  as={Link}
                  to={`/Profile/${userInfo?.id}`}
                  className="px-4 py-2"
                >
                  <div className="flex items-center gap-3 text-sm text-slate-700">
                    <FaRegUser className="text-base text-slate-500" />
                    <span>Profile</span>
                  </div>
                </DropdownItem>

                <DropdownItem
                  key="settings"
                  as={Link}
                  to={"/Settings"}
                  className="px-4 py-2"
                >
                  <div className="flex items-center gap-3 text-sm text-slate-700">
                    <IoSettingsOutline className="text-base text-slate-500" />
                    <span>Settings</span>
                  </div>
                </DropdownItem>

                <DropdownItem
                  key="logout"
                  color="danger"
                  className="text-red-600 px-4 py-2"
                  onClick={logoutHandler}
                >
                  Logout
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </NavbarContent>
        </div>
      </div>
    </HeroUiNavbar>
  );
}
