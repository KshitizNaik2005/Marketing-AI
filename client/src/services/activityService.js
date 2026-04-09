import API from "./base";

export const getActivities = async () => {
  try {
    const response = await API.get("/activity/all");
    return response.data.activities;
  } catch (error) {
    console.error("Failed to fetch activities", error);
    return [];
  }
};
