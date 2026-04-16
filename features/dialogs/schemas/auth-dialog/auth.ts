import * as yup from "yup";

export const authSchema = yup.object({
    email: yup.string().email("Invalid email").required("Email is required"),
    password: yup.string().min(8, "Password must be at least 8 characters").required("Password is required"),
    nickname: yup.string().optional().matches(/^[a-zA-Z0-9]{3,35}$/, { message: "Nickname must be 3-35 alphanumeric characters", excludeEmptyString: true }),
    termsAccepted: yup.boolean().optional(),
    rememberMe: yup.boolean().optional(),
    firstName: yup.string().optional(),
    lastName: yup.string().optional(),
    phone: yup.string().optional(),
    phoneCountryCode: yup.string().optional(),
    dateOfBirth: yup.string().optional(),
    address: yup.string().optional(),
    city: yup.string().optional(),
    zipCode: yup.string().optional(),
    gender: yup.string().oneOf(["male", "female", ""]).optional(),
    country: yup.string().optional(),
    currencyId: yup.number().transform((v, o) => (o === "" || o == null ? undefined : v)).optional(),
})

export const signUpStep1Schema = authSchema.shape({
    termsAccepted: yup.boolean().oneOf([true], "You must accept the terms and conditions").required(),
})

export const signUpStep2Schema = authSchema.shape({
    termsAccepted: yup.boolean().oneOf([true], "You must accept the terms and conditions").required(),
    firstName: yup.string().trim().min(2, "Please enter a valid name.").required("Please enter a valid name."),
    lastName: yup.string().trim().min(2, "Please enter a valid name.").required("Please enter a valid name."),
    dateOfBirth: yup.string().required("Date of birth is required"),
    gender: yup.string().oneOf(["male", "female"], "Gender is required").required("Gender is required"),
    phoneCountryCode: yup.string().required("Country code is required"),
    phone: yup.string().matches(/^\d{4,15}$/, "Enter a valid phone number").required("Phone number is required"),
    zipCode: yup.string().required("Postcode is required"),
    address: yup.string().required("Address is required"),
    country: yup.string().required("Country is required"),
    currencyId: yup.number().typeError("Currency is required").required("Currency is required"),
    city: yup.string().required("City is required"),
})

export const signUpSchema = signUpStep1Schema;
export const extendedSignUpSchema = signUpStep2Schema;
