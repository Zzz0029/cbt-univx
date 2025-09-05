export const authenticateUser = (email: string, password: string): boolean => {
  // In a real application, this would involve a call to a backend service.
  // For now, we'll just use mock credentials.
  return email === 'test@example.com' && password === 'password';
};
