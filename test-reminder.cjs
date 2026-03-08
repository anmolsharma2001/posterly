import axios from 'axios';

async function createTestEmployee() {
  const today = new Date();
  const nextWeek = new Date(today);
  nextWeek.setDate(today.getDate() + 7);

  const payload = {
    name: "Automated Reminder Test",
    email: "anmolllllll824@gmail.com", // Assuming this is your testing email from the .env
    birthday: nextWeek.toISOString().split('T')[0],
    joiningDate: "2020-01-01"
  };

  try {
    console.log(`Creating test employee with birthday on ${payload.birthday}...`);
    const res = await axios.post('http://localhost:3001/api/employees', payload);
    console.log('Success! Employee created:', res.data.name);
    console.log('Now, wait for up to 1 minute to see the automated reminder log in your backend terminal.');
  } catch (err) {
    console.error('Failed to create test employee. Make sure your backend server is running on port 3001.');
    console.error(err.message);
  }
}

createTestEmployee();
