import yup from "yup";

export const todoValidateSchema = yup.object({
  title: yup
    .string()
    .trim()
    .matches(/^[A-Za-z]/, "todo must start with a letter")
    .min(3, "todo must be at least 3 characters")
});


