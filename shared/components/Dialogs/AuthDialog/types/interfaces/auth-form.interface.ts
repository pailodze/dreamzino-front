export interface IAuthForm {
    email: string;
    password: string;
    nickname?: string;
    termsAccepted?: boolean;
    firstName?: string;
    lastName?: string;
    phone?: string;
    dateOfBirth?: string;
    address?: string;
    city?: string;
    zipCode?: string;
}