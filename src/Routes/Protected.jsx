import React, { useContext } from 'react'
import { Auth } from '../context/Mycontex'
import { Navigate, Outlet } from 'react-router';

const Protected = () => {
    const { loggedInUser } = useContext(Auth);

  if (!loggedInUser) {
    return <Navigate to={"/"} />;
  }

  return <Outlet />;
};


export default Protected
