import Contact from '../Contact/Contact.jsx';
import { useSelector } from 'react-redux';
import {
  selectFilteredContacts,
  selectLoading,
} from '../../redux/contactsSlice.js';
import css from './ContactList.module.css';

function ContactList() {
  const filteredContacts = useSelector(selectFilteredContacts);
  const isLoading = useSelector(selectLoading);

  return (
    <>
      {filteredContacts.length > 0 ? (
        <ul className={css.contact_list__content}>
          {filteredContacts.map(contact => {
            return <Contact key={contact.id} contact={contact} />;
          })}
        </ul>
      ) : null}
      {isLoading && <span>Loading...</span>}
    </>
  );
}

export default ContactList;
