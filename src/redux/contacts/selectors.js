import { createSelector } from '@reduxjs/toolkit';

import { selectNameFilter } from '../filters/selectors';

export const selectContacts = state => state.contacts.items;
export const selectLoading = state => state.contacts.loading;
export const selectError = state => state.contacts.error;

export const selectFilteredContacts = createSelector(
  [selectContacts, selectNameFilter],
  (contacts, filterValue) => {
    const normalized = filterValue.trim().toLowerCase();
    if (!normalized) return contacts;
    return contacts.filter(c => {
      const name = c.name?.toLowerCase() ?? '';
      const number = c.number?.toLowerCase() ?? '';
      return name.includes(normalized) || number.includes(normalized);
    });
  }
);
