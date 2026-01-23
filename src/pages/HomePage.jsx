import { useSelector } from 'react-redux';
import styles from './Page.module.css';
import { selectIsLoggedIn, selectUser } from '../redux/auth/selectors';

const HomePage = () => {
  const user = useSelector(selectUser);
  const isLoggedIn = useSelector(selectIsLoggedIn);

  return (
    <section className={styles.section}>
      <h1 className={styles.title}>Phonebook</h1>
      <p>
        A small application for storing a private collection of contacts. A
        user-friendly interface makes it easy to save and manage contacts, and
        also provides convenient search functionality.{' '}
        {isLoggedIn ? '' : 'Register or log in to work with the contacts list.'}
      </p>
      {isLoggedIn && <p className={styles.greeting}>Hi, {user.name}!</p>}
    </section>
  );
};

export default HomePage;
