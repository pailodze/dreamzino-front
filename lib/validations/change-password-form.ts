import * as yup from "yup";

export const changePasswordFormValidation = yup.object({
    currentPassword: yup.string().required().label("Current Password"),
    newPassword: yup.string().min(8).required().label("New Password"),
    newPasswordConfirmation: yup
        .string()
        .oneOf([yup.ref("newPassword")], "Password do not match")
        .required()
        .label("New Password Confirmation"),
});