import {
  createJWT,
  isTokenValid,
  attachCookiesToResponse,
  createToken
} from './jwt';
import { createTokenUser } from './createTokenUser';
import { generateHash, validPassword } from './password';

export default {
  createJWT,
  isTokenValid,
  attachCookiesToResponse,
  createToken,
  createTokenUser,
  generateHash,
  validPassword
}
