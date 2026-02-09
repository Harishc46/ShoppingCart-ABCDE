# Fix: "secretOrPrivateKey must have a value" Error

This error occurs because the `JWT_SECRET` environment variable is not set. Here's how to fix it:

## Quick Fix (Recommended)

Run this command in the `backend` folder:

```bash
cd backend
npm run setup-env
```

This will automatically create the `.env` file with the required configuration.

## Manual Fix

If you prefer to create it manually:

1. Navigate to the `backend` folder
2. Create a new file named `.env` (no extension)
3. Add the following content:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/shoppingcart
JWT_SECRET=my-super-secret-jwt-key-change-this-in-production-12345
```

**Important**: 
- Change the `JWT_SECRET` value to something secure in production
- Make sure there are no spaces around the `=` sign
- Make sure the file is named exactly `.env` (not `.env.txt` or anything else)

## After Creating .env File

1. **Restart your backend server**:
   ```bash
   # Stop the current server (Ctrl+C)
   # Then restart it:
   npm start
   # or
   npm run dev
   ```

2. **Try logging in again** - the error should be resolved!

## Verify It's Working

After restarting, you should see:
- `Connected to MongoDB`
- `Server is running on port 5000`
- No errors about JWT_SECRET

If you still see the error, make sure:
- The `.env` file is in the `backend` folder (same folder as `server.js`)
- The file is named exactly `.env` (check for hidden file extensions)
- You've restarted the server after creating the file
