import axios from "axios";

const BASE_URL = "https://route-posts.routemisr.com";
const NOTIFICATIONS = "/notifications";
const UNREADCOUNT_ENDPOINT = "/unread-count";
const READ_ENDPOINT = "/read";
const READALL_ENDPOINT = "/read-all";

export function getAllNotifications() {
  return axios.get(`${BASE_URL}${NOTIFICATIONS}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("user_token")}`,
    },
    params: {
      limit: 30,
    },
  });
}
export function getUnreadNotificationCount() {
  return axios.get(`${BASE_URL}${NOTIFICATIONS}${UNREADCOUNT_ENDPOINT}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("user_token")}`,
    },
  });
}
export function markNotificationAsRead(notificationId) {
  return axios.patch(
    `${BASE_URL}${NOTIFICATIONS}/${notificationId}${READ_ENDPOINT}`,
    null,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("user_token")}`,
      },
    },
  );
}
export function markAllNotificationAsRead() {
  return axios.patch(`${BASE_URL}${NOTIFICATIONS}${READALL_ENDPOINT}`, null, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("user_token")}`,
    },
  });
}
