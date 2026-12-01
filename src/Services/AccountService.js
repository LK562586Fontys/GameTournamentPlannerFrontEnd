
import { getToken } from './AuthService';

export async function loginUser(data) {
  const response = await fetch(
    'http://localhost:8081/api/accounts/login',
    {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Login failed.');
  }

  return sanitizeUser(result);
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
