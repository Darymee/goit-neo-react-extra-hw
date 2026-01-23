import LoginForm from '../components/LoginForm/LoginForm';
import styles from './Page.module.css';

const LoginPage = () => {
  return (
    <section className={`${styles.section} ${styles.narrow}`}>
      <h2 className={styles.title}>Log in</h2>
      <LoginForm />
    </section>
  );
};

export default LoginPage;
