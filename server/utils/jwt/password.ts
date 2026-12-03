import bcrypt from 'bcryptjs';

export const generateHash = (password) => {
  return bcrypt.hashSync(password, bcrypt.genSaltSync(10));
}

export const validPassword = (reqPassoword, password) => {
  return bcrypt.compareSync(reqPassoword, password);
}
