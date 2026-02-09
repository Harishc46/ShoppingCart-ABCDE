const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '.env');
const envContent = `PORT=5000
MONGODB_URI=mongodb://localhost:27017/shoppingcart
JWT_SECRET=my-super-secret-jwt-key-change-this-in-production-12345
`;

if (!fs.existsSync(envPath)) {
  fs.writeFileSync(envPath, envContent);
  console.log('✅ .env file created successfully!');
  console.log('📝 Please review and update JWT_SECRET if needed for production.');
} else {
  console.log('⚠️  .env file already exists. Skipping creation.');
  console.log('📝 Make sure JWT_SECRET is set in your .env file.');
}
