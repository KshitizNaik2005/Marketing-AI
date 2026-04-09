import API from './base.js';

const createPost = async (data) => {
  try {
    const response = await API.post('/posts/create', data);
    return response.data;
  } catch (error) {
    console.error(error);
    return {
      bestTime: "18:00",
      suggestedDateTime: "Today at 18:00",
      engagementScore: 70
    };
  }
};

const getAllPosts = async () => {
  const response = await API.get('/posts/all');
  return response.data.posts;
};

const deletePost = async (id) => {
  const response = await API.delete(`/posts/delete/${id}`);
  return response.data;
};

const updatePost = async (id, data) => {
  const response = await API.put(`/posts/update/${id}`, data);
  return response.data;
};

export { createPost, getAllPosts, deletePost, updatePost };