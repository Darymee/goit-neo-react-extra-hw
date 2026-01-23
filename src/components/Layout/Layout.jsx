import { Outlet } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import AppBar from '../AppBar/AppBar';
import styles from './Layout.module.css';

const Layout = () => {
  return (
    <>
      <AppBar />
      <main className={styles.main}>
        <Outlet />
      </main>

      <Toaster position="top-right" reverseOrder={false} />
    </>
  );
};

export default Layout;
