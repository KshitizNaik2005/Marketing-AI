import * as yup from "yup";

export const LoginSchema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email required"),
  password: yup.string().min(6, "Password must be at least 6 characters").required("Password required"),
});

export const RegisterSchema = yup.object().shape({
  businessName: yup.string().required("Business name required"),
  email: yup.string().email("Invalid email").required("Email required"),
  password: yup.string().min(6, "Password must be at least 6 characters").required("Password required"),
});

export const PostSchema = yup.object().shape({
  caption: yup.string().required("Caption required"),
  platform: yup.string().required("Platform required"),
  scheduleDate: yup.string().optional(),
});

export const CampaignSchema = yup.object().shape({
  name: yup.string().required("Campaign name required"),
  description: yup.string().optional(),
  posts: yup.array().of(yup.string()).optional(),
});

export const ProfileSchema = yup.object().shape({
  businessName: yup.string().required("Business name required"),
});