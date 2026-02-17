export class AuthSuccessDto {
  user: {
    id: string;
    username: string;
    email: string;
    phone: string;
    profilePic: string;
    passwordResetAt: Date;
  };
}