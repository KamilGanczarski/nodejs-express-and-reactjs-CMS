import axios, { AxiosRequestConfig } from 'axios';
import { TokenUserModel } from '../interfaces/interfaces';

export const baseApiUrl = 'http://localhost:3001';
export const baseAppUrl = 'http://localhost:3000';
export const axiosHeaders: AxiosRequestConfig = {
  withCredentials: true
};
export const axiosHeadersImage: AxiosRequestConfig = {
  withCredentials: true,
  headers: {
    'Content-Type': 'multipart/form-data'
  }
};

/**
 * Redirect depend on permission
 * @param permission 
 */
export const redirectAfterLogin = (permission: string) => {
  switch (permission) {
    case 'admin':
      window.location.replace(`${baseAppUrl}/admin/home`);
      break;
    default:
      window.location.replace(`${baseAppUrl}/404`);
      break;
  }
}

// Check valid token
export const checkValidToken = async (): Promise<TokenUserModel> => {
  return await axios.get(`${baseApiUrl}/api/v1/auth/check-token`, axiosHeaders)
    .then(res => res.data.user)
    .catch(error => {
      throw new Error(error);
    });
}

// Redirect if token is valid
export const redirectIfValidToken = async () => {
  try {
    const user: TokenUserModel = await checkValidToken();
    if (user.changePassword) {
      redirectTo('/change-password');
      return;
    }

    redirectAfterLogin(user.role);
  } catch (error: any) {
    console.log(error.message)
  }
}

// Redirect to with parameters (optionally)
export const redirectTo = (link: string, parameters: string = '') => {
  window.location.replace(
    `${baseAppUrl}${link}${parameters && '/' + parameters}`
  );
}

/**
 * Send post to server with login and password,
 *    if correct redirect to specyfic page,
 *    else return response
 * @param login Login
 * @param password Password
 * @returns Return response from server if unauthorized
 */
export const loginToServer = async (login: string, password: string) => {
  const response = await axios.post(`${baseApiUrl}/api/v1/auth/login`, {
      login: login,
      password: password
    }, axiosHeaders)
    .then((response) => {
      if (!response?.data?.user) {
        return 'Error during login';
      }

      const user: TokenUserModel = response.data.user;
      if (user.changePassword) {
        redirectTo('/change-password', '');
      }
      else {
        redirectAfterLogin(user.role);
      }
      return '';
    })
    .catch(error => {
      if (error.response.data.msg) {
        return error.response.data.msg;
      }
      return 'Error with server';
    });

  return response;
}
