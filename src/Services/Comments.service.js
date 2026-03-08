import axios from "axios";

const BASE_URL = "https://route-posts.routemisr.com/posts";
const ENDPOINT = "/comments";
const COMMENT_LIKE_ENDPOINT = "/like";
const REPLIES_ENDPOINT = "/replies";

export function getPostComments(postId) {
  return axios.get(`${BASE_URL}/${postId}${ENDPOINT}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("user_token")}`,
    },
  });
}
export function addNewComment(postId, formData) {
  return axios.post(`${BASE_URL}/${postId}${ENDPOINT}`, formData, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("user_token")}`,
    },
  });
}
export function updateComment(postId, formData, commentId) {
  return axios.put(`${BASE_URL}/${postId}${ENDPOINT}/${commentId}`, formData, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("user_token")}`,
    },
  });
}
export function deleteComment(postId, commentId) {
  return axios.delete(`${BASE_URL}/${postId}${ENDPOINT}/${commentId}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("user_token")}`,
    },
  });
}
export function toggleCommentLike(postId, commentId) {
  return axios.put(`${BASE_URL}/${postId}${ENDPOINT}/${commentId}${COMMENT_LIKE_ENDPOINT}`, null, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("user_token")}`,
    },
  });
}
export function getCommentReplies(postId, commentId) {
  return axios.get(`${BASE_URL}/${postId}${ENDPOINT}/${commentId}${REPLIES_ENDPOINT}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("user_token")}`,
    },
  });
}
export function createReply(postId, commentId, formData) {
  return axios.post(`${BASE_URL}/${postId}${ENDPOINT}/${commentId}${REPLIES_ENDPOINT}`, formData, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("user_token")}`,
    },
  });
}

