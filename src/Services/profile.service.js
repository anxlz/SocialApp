import axios from "axios";

const BASE_URL = "https://route-posts.routemisr.com/users";
const POSTS_ENDPOINT = "/posts";
const PROFILE_INFO = '/profile-data'
const USER_PROFILE = '/profile'
const BOOKMARKS = '/bookmarks'
const UPLOAD_PHOTO = '/upload-photo'
const FOLLOW_USER = '/follow'
const FOLLOW_SUGGESTIONS = '/suggestions'

export function getUserPosts(userId) {
  return axios.get(`${BASE_URL}/${userId}${POSTS_ENDPOINT}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("user_token")}`,
    },
  });
}
export function getProfileInfo() {
  return axios.get(`${BASE_URL}${PROFILE_INFO}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("user_token")}`,
    },
  });
}
export function getUserProfile(userId) {
  return axios.get(`${BASE_URL}/${userId}${USER_PROFILE}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("user_token")}`,
    },
  });
}
export function getBookmarks() {
  return axios.get(`${BASE_URL}${BOOKMARKS}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("user_token")}`,
    },
  });
}

export function uploadProfilePhoto(formdata) {
  return axios.put(`${BASE_URL}${UPLOAD_PHOTO}`, formdata,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("user_token")}`
      }
    }
  )
}
export function toggleFollowUser(userId) {
  return axios.put(`${BASE_URL}/${userId}${FOLLOW_USER}`, null,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("user_token")}`
      }
    }
  )
}
export function getFollowSuggestions(limit = 5,page) {
  return axios.get(`${BASE_URL}${FOLLOW_SUGGESTIONS}`, {
    params: {
      limit,
      page
    },
    headers: {
      Authorization: `Bearer ${localStorage.getItem("user_token")}`
    }
  })
}
