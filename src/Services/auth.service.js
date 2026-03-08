import axios from "axios";

const BASE_URL = "https://route-posts.routemisr.com/users";

export function changePassword(data) {
  return axios.patch(`${BASE_URL}/change-password`, data, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("user_token")}`,
    },
  });
}
