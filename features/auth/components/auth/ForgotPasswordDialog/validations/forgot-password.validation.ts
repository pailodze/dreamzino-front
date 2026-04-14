import * as yup from "yup";

export const forgotPasswordValidation = yup.object({
  email: yup.string().email().required(),
});
