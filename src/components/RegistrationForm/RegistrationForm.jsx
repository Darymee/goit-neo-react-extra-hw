import { Form, Formik, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';

import { register } from '../../redux/auth/operations';
import styles from './RegistrationForm.module.css';
import { toastSuccessStyles } from '../../utils/toastStyles';

const schema = Yup.object({
  name: Yup.string().min(2).max(64).required('Required'),
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string().min(7, 'Min 7 chars').max(64).required('Required'),
});

const RegistrationForm = () => {
  const dispatch = useDispatch();

  const handleSubmit = async (values, actions) => {
    const resultAction = await dispatch(register(values));
    if (register.fulfilled.match(resultAction)) {
      toast.success('Account created', { style: toastSuccessStyles });
      actions.resetForm();
      return;
    }

    toast.error(resultAction.payload ?? 'Registration failed');
  };

  return (
    <Formik
      initialValues={{ name: '', email: '', password: '' }}
      validationSchema={schema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form className={styles.form}>
          <label className={styles.label}>
            <span className={styles.labelText}>Name</span>
            <Field name="name" className={styles.field} />
            <ErrorMessage
              name="name"
              component="div"
              className={styles.error}
            />
          </label>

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
            {isSubmitting ? 'Creating…' : 'Register'}
          </button>
        </Form>
      )}
    </Formik>
  );
};

export default RegistrationForm;
