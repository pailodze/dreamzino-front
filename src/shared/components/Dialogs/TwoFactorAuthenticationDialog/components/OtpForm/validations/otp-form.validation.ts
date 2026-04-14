import * as yup from "yup";

export const otpFormValidationSchema = yup.object({
  totpCode: yup.string().required().label("One Time Code"),
});
