import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

// Utils
import { UserModel, TokenUserModel } from '../../interfaces/interfaces';
import { baseApiUrl, axiosHeaders, checkValidToken } from '../../utils/tokenAPI';

// Components
import Sidebar from '../../components/Sidebar/Sidebar';
import EditUserForm from '../../components/Admin/EditUserForm/EditUserForm'
import ManagePermissions from '../../components/Admin/ManagePermissions/ManagePermissions'

// Data
import { sidebarLinks } from '../../components/Sidebar/data';

interface EditUserParams {
  propsUserId: string;
}

type Props = {};

export default function EditUser({}: Props) {
  const { propsUserId } = useParams<any>();

  const [userId, setUserId] = useState('');
  const [User, setUser] = useState<UserModel>();
  const [editLoggedUser, setEditLoggedUser] = useState(false);

  const checkUser = async () => {
    const user: TokenUserModel = await checkValidToken();
    let currectUserId: string = '';

    if (!propsUserId || propsUserId === user.userId) {
      setEditLoggedUser(true);
      currectUserId = user.userId;
    }
    else {
      setEditLoggedUser(false);
      currectUserId = propsUserId;
    }

    setUserId(currectUserId);
    fetchCurrentUser(currectUserId);
  }

  const fetchCurrentUser = async (id: string) => {
    await axios.get(`${baseApiUrl}/api/v1/users/${id}`, axiosHeaders)
      .then(res => {
        setUser(res.data.user);
      })
      .catch(error => {
        console.log(error);
      });
  }

  const toggleSidebar = () => {
    document.querySelectorAll(".Sidebar")[0].classList.toggle("toggled");
  }

  useEffect(() => {
    checkUser();
  } , []);

  return (
    <section className="d-flex Sidebar admin">
      {/* Sidebar */}
      <Sidebar links={sidebarLinks} />
      <div className="sidebar-wrapper-under"></div>
      <div className="sidebar-wrapper-under-shadow btn-toggle-sidebar" onClick={toggleSidebar}></div>

      {/* Sidebar page content wrapper */}
      <main className="main container-fluid px-0">
        <div className="div-under-navbar"></div>
        <h2 className="py-5 mx-0 my-0 text-center">Edit user</h2>

        {userId &&
          <>
            <EditUserForm userId={userId} editLoggedUser={editLoggedUser} />
            {!editLoggedUser && User &&
              <ManagePermissions
                userId={userId}
                permission={User.permission}
                fetchCurrentUser={fetchCurrentUser} />
            }
          </>
        }
      </main>
    </section>
  );
}
