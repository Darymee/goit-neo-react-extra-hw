import RegistrationForm from '../components/RegistrationForm/RegistrationForm';
import styles from './Page.module.css';

const RegistrationPage = () => {
  return (
    <section className={`${styles.section} ${styles.narrow}`}>
      <h2 className={styles.title}>Create account</h2>
      <RegistrationForm />
    </section>
  );
};

export default RegistrationPage;
