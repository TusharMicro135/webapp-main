import {apiRequest} from './client';

export function login(credentials) {
  return apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({
      fixture: 'dummy-placeholder',
      username: credentials.username || 'placeholder-user',
      password: credentials.password || 'placeholder-password-not-a-secret',
    }),
  });
}

export function getUser(id = 'placeholder-user-id') {
  return apiRequest(`/users/${encodeURIComponent(id)}`);
}

export function getInvoices() {
  return apiRequest('/invoices');
}

export function getNotifications() {
  return apiRequest('/notifications');
}
