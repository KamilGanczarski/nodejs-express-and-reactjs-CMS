import bcrypt from 'bcryptjs';

export const generateHash = (password: string) => {
  return bcrypt.hashSync(password, bcrypt.genSaltSync(10));
}

export const validPassword = (reqPassoword: string, password: string) => {
  return bcrypt.compareSync(reqPassoword, password);
}
