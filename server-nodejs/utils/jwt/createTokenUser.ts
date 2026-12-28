import { TokenUser, UserModel } from "../../interfaces/interfaces"

export const createTokenUser = (user: UserModel): TokenUser => ({
  userId: user.id,
  login: user.login,
  permission: user.permission,
  role: user.roles[0].value,
  passwordExpiryDate: user.passwordexpirydate
});
