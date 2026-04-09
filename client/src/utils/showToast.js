import toast from "react-hot-toast";

export const showSuccess = (msg) => {
  try {
    toast.success(msg);
  } catch (error) {
    console.error("Toast success failed:", error);
  }
};

export const showError = (msg) => {
  try {
    toast.error(msg);
  } catch (error) {
    console.error("Toast error failed:", error);
  }
};

export const showLoading = (msg) => {
  try {
    toast.loading(msg);
  } catch (error) {
    console.error("Toast loading failed:", error);
  }
};