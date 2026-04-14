import * as yup from "yup";

export const kycPersonalIdValidation = yup.object({
  personalIdNumber: yup.string().required().label("Personal ID Number"),
});
