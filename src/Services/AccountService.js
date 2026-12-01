
import { getToken } from './AuthService';

const BASE_URL = 'http://localhost:8081/api/accounts';

async function authenticatedRequest(endpoint, options = {}) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${getToken()}`,
      ...(options.body && {
        'Content-Type': 'application/json'
      }),
      ...options.headers,
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || 'Account request failed.'
    );
  }

  return result;
}

export async function getMyAccount() {
  return authenticatedRequest('/me');
}

export async function updatePassword(data) {
  return authenticatedRequest('/me/password', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function updateEmailAddress(data) {
  return authenticatedRequest('/me/email', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function updateProfile(data) {
  return authenticatedRequest('/me/profile', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}
