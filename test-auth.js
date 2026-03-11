const BASE_URL = 'http://localhost:3000/api/v1';

async function testAuth() {
  const adminEmail = `admin_${Math.floor(Math.random() * 10000)}@test.com`;
  
  try {
    console.log('--- Step 1: Registering User ---');
    const regRes = await fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Admin User',
        email: adminEmail,
        password: 'password123',
        role: 'admin'
      })
    });
    const regData = await regRes.json();
    console.log('Registration Status:', regRes.status, regData);

    if (regRes.status !== 201) {
        console.error('Registration failed, stopping test.');
        return;
    }

    console.log('\n--- Step 2: Logging In ---');
    const loginRes = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: adminEmail,
        password: 'password123'
      })
    });
    const loginData = await loginRes.json();
    const token = loginData.token;
    console.log('Login Status:', loginRes.status, token ? 'Token obtained' : 'No token');

    console.log('\n--- Step 3: Access Protected Route (POST /dishes) ---');
    const dishRes = await fetch(`${BASE_URL}/dishes`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        name: 'Secured Dish ' + Date.now(),
        price: 99,
        description: 'Test dish'
      })
    });
    const dishData = await dishRes.json();
    console.log('Protected Route Status:', dishRes.status, dishData);

    console.log('\n--- Step 4: Access Protected Route (Missing Token) ---');
    const failRes = await fetch(`${BASE_URL}/dishes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Should Fail' })
    });
    const failData = await failRes.json();
    console.log('Expected Failure Status:', failRes.status, failData);

  } catch (error) {
    console.error('Test Failed:', error.message);
  }
}

testAuth();
