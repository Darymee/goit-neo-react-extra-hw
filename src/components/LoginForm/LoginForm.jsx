import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';

import { login } from '../../redux/auth/operations';
import styles from './LoginForm.module.css';
import { toastSuccessStyles } from '../../utils/toastStyles';

const schema = Yup.object({
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string().required('Required'),
});

const LoginForm = () => {
  const dispatch = useDispatch();

  const handleSubmit = async (values, actions) => {
    const resultAction = await dispatch(login(values));
    if (login.fulfilled.match(resultAction)) {
      toast.success('Welcome back', { style: toastSuccessStyles });
      actions.resetForm();
      return;
    }

    toast.error(resultAction.payload ?? 'Login failed');
  };

  return (
    <Formik
      initialValues={{ email: '', password: '' }}
      validationSchema={schema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form className={styles.form}>
          <label className={styles.label}>
            <span className={styles.labelText}>Email</span>
            <Field name="email" type="email" className={styles.field} />
            <ErrorMessage
              name="email"
              component="div"
              className={styles.error}
            />
          </label>

          <label className={styles.label}>
            <span className={styles.labelText}>Password</span>
            <Field name="password" type="password" className={styles.field} />
            <ErrorMessage
              name="password"
              component="div"
              className={styles.error}
            />
          </label>

          <button
            type="submit"
            disabled={isSubmitting}
            className={styles.button}
          >
            {isSubmitting ? 'Logging in…' : 'Log in'}
          </button>
        </Form>
      )}
    </Formik>
  );
};

export default LoginForm;
