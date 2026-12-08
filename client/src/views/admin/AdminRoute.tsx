import React, { useEffect, useState } from 'react';
import { Outlet } from 'react-router';

// Utils
import { TokenUserModel } from '../../interfaces/interfaces';
import { redirectTo, checkValidToken } from '../../utils/tokenAPI';

type Props = {};

export default function AdminRoute({}: Props) {
  const [isLoading, setIsLoading] = useState(true);

  const checkValidTokenAndRedirectUserIfNeeded = async () => {
    try {
      const user: TokenUserModel = await checkValidToken();

      // Redirect to change-password if password expired
      if (user.changePassword) {
        redirectTo('/change-password');
      }
      // Redirect to login if user hasn't specyfic permissions
      else if (!['admin'].includes(user.role)) {
        redirectTo('/login');
      }

      setIsLoading(false);
    } catch (error) {
      redirectTo('/login');
      setIsLoading(false);
    }
  }

  useEffect(() => {
    document.title = "Admin"
    checkValidTokenAndRedirectUserIfNeeded();
  }, []);

  if (isLoading) {
    return <div></div>;
  }

  return (
    <Outlet />
  );
}
