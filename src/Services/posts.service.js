import axios from "axios";

const BASE_URL = "https://route-posts.routemisr.com/posts";
const SHARE_ENDPOINT = "/share";
const BOOKMARK_ENDPOINT = "/bookmark";
const LIKE_ENDPOINT = "/like";
const LIKES_ENDPOINT = "/likes";
const FEED_ENDPOINT = "/feed";

export function getAllPosts() {
  return axios.get(BASE_URL, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("user_token")}`,
    },
  });
}
export function getSinglePost(postId) {
  return axios.get(`${BASE_URL}/${postId}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("user_token")}`,
    },
    params: {
      limit: 20,
    },
  });
}

export function addNewPost(formData) {
  return axios.post(BASE_URL, formData, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("user_token")}`,
    },
  });
}

export function updatePost(id, formData) {
  return axios.put(`${BASE_URL}/${id}`, formData, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("user_token")}`,
    },
  });
}

export function deletePost(id) {
  return axios.delete(`${BASE_URL}/${id}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("user_token")}`,
    },
  });
}
export function sharePost(id, data) {
  return axios.post(`${BASE_URL}/${id}${SHARE_ENDPOINT}`, data, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("user_token")}`,
    },
  });
}
export function toggleBookmark(postId) {
  return axios.put(`${BASE_URL}/${postId}${BOOKMARK_ENDPOINT}`, null, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("user_token")}`,
    },
  });
}
export function toggleLike(postId) {
  return axios.put(`${BASE_URL}/${postId}${LIKE_ENDPOINT}`, null, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("user_token")}`,
    },
  });
}
export function getPostLikes(postId) {
  return axios.get(`${BASE_URL}/${postId}${LIKES_ENDPOINT}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("user_token")}`,
    },
  });
}
export function getHomeFeed() {
  return axios.get(`${BASE_URL}${FEED_ENDPOINT}`, {
    params: {
      only: "following",
    },
    headers: {
      Authorization: `Bearer ${localStorage.getItem("user_token")}`,
    },
  });
}
