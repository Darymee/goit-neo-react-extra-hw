import { FaUser } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { selectUser } from '../../redux/auth/selectors';
import { logout } from '../../redux/auth/operations';

import styles from './UserMenu.module.css';

const UserMenu = () => {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className={styles.menu}>
      <div className={styles.user}>
        <FaUser color="#a9c1ff" />
        <p className={styles.name}>{user.name}</p>
      </div>
      <button type="button" onClick={handleLogout} className={styles.logoutBtn}>
        Log out
      </button>
    </div>
  );
};

export default UserMenu;
