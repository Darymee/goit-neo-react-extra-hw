import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';

import styles from './ContactsPage.module.css';

import ContactForm from '../../components/ContactForm/ContactForm';
import ContactList from '../../components/ContactForm/ContactList/ContactList';
import SearchBox from '../../components/SearchBox/SearchBox';

import {
  selectContacts,
  selectError,
  selectLoading,
} from '../../redux/contacts/selectors';
import { fetchContacts } from '../../redux/contacts/operations';

const ContactsPage = () => {
  const dispatch = useDispatch();
  const contacts = useSelector(selectContacts);
  const loading = useSelector(selectLoading);
  const error = useSelector(selectError);

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>Phonebook</h1>
            <p className={styles.subtitle}>
              Add, find and manage your contacts
            </p>
          </div>
        </header>

        <main className={styles.grid}>
          <section className={styles.leftCol}>
            <h2 className={styles.sectionTitle}>New contact</h2>
            <ContactForm />
          </section>

          <section className={styles.rightCol}>
            <h2 className={styles.sectionTitle}>Contacts</h2>

            {loading && <p className={styles.empty}>Loading contacts...</p>}

            {!loading && error && (
              <p className={styles.empty}>Failed to load contacts: {error}</p>
            )}

            {!loading && !error && contacts.length > 0 && (
              <>
                <SearchBox />
                <ContactList />
              </>
            )}

            {!loading && !error && contacts.length === 0 && (
              <p className={styles.empty}>
                No contacts yet. Add your first contact on the left.
              </p>
            )}
          </section>
        </main>
      </div>
    </div>
  );
};

export default ContactsPage;
