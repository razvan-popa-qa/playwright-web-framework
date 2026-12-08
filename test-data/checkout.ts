import { type CustomerInfo } from '../pages/CheckoutPages';

/** Customer details for the checkout form. */
export const customers: Record<'valid', CustomerInfo> = {
  valid: { firstName: 'Ada', lastName: 'Lovelace', postalCode: '10115' },
};

/** Error messages SauceDemo shows, kept here so tests can compare against them. */
export const messages = {
  lockedOut: 'Sorry, this user has been locked out.',
  invalidCredentials: 'Username and password do not match any user in this service',
  firstNameRequired: 'First Name is required',
  orderComplete: 'Thank you for your order!',
} as const;
