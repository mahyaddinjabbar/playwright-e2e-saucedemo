/**
 * Centralized test data — no credentials or magic strings inside test files.
 * SauceDemo publishes these demo credentials on its login page.
 */

export const USERS = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  lockedOut: { username: 'locked_out_user', password: 'secret_sauce' },
  problem: { username: 'problem_user', password: 'secret_sauce' },
  invalid: { username: 'not_a_real_user', password: 'wrong_password' },
} as const;

export const PRODUCTS = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light',
  boltTShirt: 'Sauce Labs Bolt T-Shirt',
} as const;

export const CHECKOUT_INFO = {
  firstName: 'Test',
  lastName: 'User',
  postalCode: 'LV-1010',
} as const;

export const ERROR_MESSAGES = {
  lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
  invalidCredentials:
    'Epic sadface: Username and password do not match any user in this service',
  missingUsername: 'Epic sadface: Username is required',
} as const;
