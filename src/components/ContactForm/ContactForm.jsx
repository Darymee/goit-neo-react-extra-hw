import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';

import styles from './ContactForm.module.css';
import { selectContacts } from '../../redux/contacts/selectors';
import { addContact } from '../../redux/contacts/operations';
import { normalizeName, normalizeNumber } from '../../utils/contactValidation';
import { toastErrorStyles, toastSuccessStyles } from '../../utils/toastStyles';

const yupField = label =>
  Yup.string()
    .trim()
    .min(3, 'Minimum 3 characters')
    .max(50, 'Maximum 50 characters')
    .required(`Field ${label} is required`);

const validationSchema = Yup.object({
  name: yupField('Name').matches(/[A-Za-zА-Яа-яЁёІіЇїЄє]/, 'Only letters'),
  number: Yup.string()
    .trim()
    .matches(/^[\d-]+$/, 'Only digits and "-" allowed')
    .matches(/.*\d.*/, 'Number must contain at least one digit')
    .max(30, 'Maximum 30 characters')
    .required('Field Number is required'),
});

const ContactForm = () => {
  const dispatch = useDispatch();
  const contacts = useSelector(selectContacts);

  const handleSubmit = async (values, actions) => {
    const nameTrim = values.name.trim();
    const numberTrim = values.number.trim();

    const nameN = normalizeName(nameTrim);
    const numberN = normalizeNumber(numberTrim);

    const nameExists = contacts.some(c => normalizeName(c.name) === nameN);
    if (nameExists) {
      toast.error(`Contact with name "${nameTrim}" already exists.`, {
        style: toastErrorStyles,
      });
      return;
    }

    const numberExists = contacts.some(
      c => normalizeNumber(c.number) === numberN
    );
    if (numberExists) {
      toast.error(
        `Number "${numberTrim}" is already used by another contact.`,
        {
          style: toastErrorStyles,
        }
      );
      return;
    }

    try {
      await dispatch(
        addContact({ name: nameTrim, number: numberTrim })
      ).unwrap();
      actions.resetForm();

      toast.success(`Contact "${nameTrim}" saved successfully.`, {
        style: toastSuccessStyles,
      });
    } catch {
      toast.error(`Failed to save contact "${nameTrim}".`, {
        style: toastErrorStyles,
      });
    }
  };

  return (
    <Formik
      initialValues={{ name: '', number: '' }}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting, isValid, dirty }) => (
        <Form className={styles.form} autoComplete="off">
          <div className={styles.fieldGroup}>
            <label htmlFor="name" className={styles.label}>
              Name
            </label>
            <Field
              id="name"
              name="name"
              type="text"
              className={styles.input}
              placeholder="Enter name"
            />
            <ErrorMessage
              name="name"
              component="div"
              className={styles.error}
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="number" className={styles.label}>
              Number
            </label>
            <Field
              id="number"
              name="number"
              type="tel"
              className={styles.input}
              placeholder="123-45-67"
            />
            <ErrorMessage
              name="number"
              component="div"
              className={styles.error}
            />
          </div>

          <div className={styles.actions}>
            <button
              type="submit"
              className={styles.button}
              disabled={isSubmitting || !dirty || !isValid}
            >
              Add contact
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default ContactForm;
