export const handleLogin = async (email, password) => {
  try {
    const response = await fetch('https://strapi-stoefflf.edulab.htl-villach.at/api/auth/local', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        identifier: email,
        password: password,
      }),
    });

    const data = await response.json();
    if (response.ok) {
      // Store the token and redirect or do something else
      localStorage.setItem('jwt', data.jwt);
    } else {
      // Handle errors, show messages to the user
    }
  } catch (error) {
    console.error('Login error:', error);
  }
};
