import API from "./base";

const generateCaption = async (data) => {
  const response = await API.post('/ai/generate-caption', data);
  return response.data;
};

export { generateCaption };