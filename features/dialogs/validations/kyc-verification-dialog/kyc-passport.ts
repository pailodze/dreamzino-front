import * as yup from "yup";

export const kycPassportValidation = yup.object({
  fullName: yup.string().min(2).required().label("Full Name"),
  personalIdNumber: yup.string().required().label("Personal ID Number"),
});
