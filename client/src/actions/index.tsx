import axios from 'axios';

// Utils
import { baseApiUrl, baseAppUrl, axiosHeaders } from '../utils/tokenAPI';

export const logoutUserRequest = async () => {
  await axios.get(`${baseApiUrl}/api/v1/auth/logout`, axiosHeaders)
    .then(res => {
      window.location.replace(`${baseAppUrl}/login`);
    })
    .catch(error => {
      console.log(error);
    });
}
