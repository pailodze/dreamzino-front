import * as yup from "yup";

export const authSchema = yup.object({
    email: yup.string().email("Invalid email").required("Email is required"),
    password: yup.string().min(8, "Password must be at least 8 characters").required("Password is required"),
    nickname: yup.string().optional().matches(/^[a-zA-Z0-9]{3,35}$/, { message: "Nickname must be 3-35 alphanumeric characters", excludeEmptyString: true }),
    termsAccepted: yup.boolean().optional(),
    firstName: yup.string().optional(),
    lastName: yup.string().optional(),
    phone: yup.string().optional(),
    dateOfBirth: yup.string().optional(),
    address: yup.string().optional(),
    city: yup.string().optional(),
    zipCode: yup.string().optional(),
})

export const signUpSchema = authSchema.shape({
    termsAccepted: yup.boolean().oneOf([true], "You must accept the terms and conditions").required(),
})

export const extendedSignUpSchema = authSchema.shape({
    termsAccepted: yup.boolean().oneOf([true], "You must accept the terms and conditions").required(),
    firstName: yup.string().required("First name is required"),
    lastName: yup.string().required("Last name is required"),
    phone: yup.string().required("Phone number is required"),
    dateOfBirth: yup.string().required("Date of birth is required"),
    address: yup.string().required("Address is required"),
    city: yup.string().required("City is required"),
    zipCode: yup.string().required("Zip code is required"),
})
