# Activity Log / Audit Trail API

A backend API built using **Node.js**, **Express.js**, **MongoDB**, **Mongoose**, **JWT**, and **bcryptjs**. This project records sensitive user actions such as login, profile update, and account deletion in an audit log collection. Each log stores who performed the action, what action was performed, when it happened, the affected resource, and the IP address. Audit logs can be fetched using admin-only protected endpoints with filters for user, action, and date range.

## Features

- User registration and login
- Password hashing using bcryptjs
- JWT-based authentication
- Role-based access control
- User roles: admin and user
- Activity log / audit trail system
- Log sensitive actions automatically
- Store logs in MongoDB
- Track who performed the action
- Track action type
- Track action description
- Track affected resource
- Track IP address
- Track action date and time
- Admin-only audit log routes
- Filter audit logs by user
- Filter audit logs by action
- Filter audit logs by date range
- Fetch single audit log by ID
- Proper status codes and error messages

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token
- bcryptjs
- dotenv
- nodemon

## Project Structure

activity-log-audit-api/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authController.js
│   ├── userController.js
│   └── auditLogController.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── roleMiddleware.js
│
├── models/
│   ├── User.js
│   └── AuditLog.js
│
├── routes/
│   ├── authRoutes.js
│   ├── userRoutes.js
│   └── auditLogRoutes.js
│
├── utils/
│   └── createAuditLog.js
│
├── .env
├── server.js
├── package.json
└── README.md

## Installation

Clone the repository:

git clone https://github.com/your-username/activity-log-audit-api.git

Go to the project folder:

cd activity-log-audit-api

Install dependencies:

npm install

Install required packages manually if needed:

npm install express mongoose bcryptjs jsonwebtoken dotenv

npm install nodemon --save-dev

## Environment Variables

Create a `.env` file in the root directory and add the following:

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/activity_log_api
JWT_SECRET=your_secret_key_here

You can replace the MongoDB URI with your MongoDB Atlas connection string if you are using Atlas.

## Run the Project

For development:

npm run dev

For production:

npm start

The server will run on:

http://localhost:5000

## API Base URL

http://localhost:5000/api

## Authentication Routes

### Register User

POST /api/auth/register

Request Body:

{
  "name": "John",
  "email": "john@example.com",
  "password": "123456"
}

Success Response:

{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "USER_ID",
    "name": "John",
    "email": "john@example.com",
    "role": "user"
  }
}

### Login User

POST /api/auth/login

Request Body:

{
  "email": "john@example.com",
  "password": "123456"
}

Success Response:

{
  "success": true,
  "message": "Login successful",
  "token": "JWT_TOKEN_HERE",
  "user": {
    "id": "USER_ID",
    "name": "John",
    "email": "john@example.com",
    "role": "user"
  }
}

When a user logs in successfully, an audit log is created with the action `USER_LOGIN`.

## Authorization

For protected routes, send the JWT token in the Authorization header:

Authorization: Bearer your_token_here

Example:

Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6...

## User Routes

These routes require a valid login token.

### Get My Profile

GET /api/users/profile

Headers:

Authorization: Bearer your_token_here

Success Response:

{
  "success": true,
  "user": {
    "_id": "USER_ID",
    "name": "John",
    "email": "john@example.com",
    "role": "user",
    "isBlocked": false,
    "createdAt": "2026-05-25T10:30:00.000Z",
    "updatedAt": "2026-05-25T10:30:00.000Z"
  }
}

### Update My Profile

PATCH /api/users/profile

Headers:

Authorization: Bearer your_token_here

Request Body:

{
  "name": "John Updated",
  "email": "johnupdated@example.com"
}

Success Response:

{
  "success": true,
  "message": "Profile updated successfully",
  "user": {
    "_id": "USER_ID",
    "name": "John Updated",
    "email": "johnupdated@example.com",
    "role": "user",
    "isBlocked": false
  }
}

When a user updates their profile, an audit log is created with the action `USER_UPDATE`.

### Delete My Profile

DELETE /api/users/profile

Headers:

Authorization: Bearer your_token_here

Success Response:

{
  "success": true,
  "message": "Account deleted successfully"
}

When a user deletes their account, an audit log is created with the action `USER_DELETE`.

## Audit Log Routes

These routes can only be accessed by users with the `admin` role.

### Get All Audit Logs

GET /api/audit-logs

Headers:

Authorization: Bearer admin_token_here

Success Response:

{
  "success": true,
  "count": 2,
  "logs": [
    {
      "_id": "LOG_ID",
      "performedBy": {
        "_id": "USER_ID",
        "name": "John",
        "email": "john@example.com",
        "role": "user"
      },
      "action": "USER_UPDATE",
      "description": "john@example.com updated their profile",
      "resourceType": "User",
      "resourceId": "USER_ID",
      "ipAddress": "::1",
      "createdAt": "2026-05-25T10:30:00.000Z",
      "updatedAt": "2026-05-25T10:30:00.000Z"
    }
  ]
}

### Get Single Audit Log

GET /api/audit-logs/:id

Example:

GET /api/audit-logs/6650abc123456789

Headers:

Authorization: Bearer admin_token_here

Success Response:

{
  "success": true,
  "log": {
    "_id": "LOG_ID",
    "performedBy": {
      "_id": "USER_ID",
      "name": "John",
      "email": "john@example.com",
      "role": "user"
    },
    "action": "USER_UPDATE",
    "description": "john@example.com updated their profile",
    "resourceType": "User",
    "resourceId": "USER_ID",
    "ipAddress": "::1",
    "createdAt": "2026-05-25T10:30:00.000Z",
    "updatedAt": "2026-05-25T10:30:00.000Z"
  }
}

## Audit Log Filters

You can filter audit logs using query parameters.

### Filter by User

GET /api/audit-logs?user=USER_ID

Example:

GET /api/audit-logs?user=6650abc123456789

### Filter by Action

GET /api/audit-logs?action=USER_UPDATE

Example:

GET /api/audit-logs?action=USER_LOGIN

### Filter by Start Date

GET /api/audit-logs?startDate=2026-05-01

### Filter by End Date

GET /api/audit-logs?endDate=2026-05-30

### Filter by Date Range

GET /api/audit-logs?startDate=2026-05-01&endDate=2026-05-30

### Combined Filter

GET /api/audit-logs?user=USER_ID&action=USER_UPDATE&startDate=2026-05-01&endDate=2026-05-30

## User Model

The user model contains the following fields:

{
  name: String,
  email: String,
  password: String,
  role: String,
  isBlocked: Boolean
}

Default user role:

role: "user"

Available roles:

["admin", "user"]

## Audit Log Model

The audit log model stores activity details.

{
  performedBy: ObjectId,
  action: String,
  description: String,
  resourceType: String,
  resourceId: ObjectId,
  ipAddress: String,
  createdAt: Date,
  updatedAt: Date
}

## Audit Log Fields Explanation

performedBy:
The user who performed the action.

action:
The type of action performed, such as USER_LOGIN, USER_UPDATE, or USER_DELETE.

description:
A readable message explaining what happened.

resourceType:
The type of resource affected. Example: User.

resourceId:
The ID of the affected resource.

ipAddress:
The IP address from where the action was performed.

createdAt:
The date and time when the log was created.

## Example Audit Log Document

{
  "_id": "6650abc123456789",
  "performedBy": "6649abc987654321",
  "action": "USER_UPDATE",
  "description": "john@example.com updated their profile",
  "resourceType": "User",
  "resourceId": "6649abc987654321",
  "ipAddress": "::1",
  "createdAt": "2026-05-25T10:30:00.000Z",
  "updatedAt": "2026-05-25T10:30:00.000Z"
}

## Supported Audit Actions

USER_LOGIN

USER_UPDATE

USER_DELETE

USER_BLOCK

USER_UNBLOCK

USER_PROMOTE

USER_DEMOTE

## How Audit Logging Works

When a sensitive action happens, the system calls the `createAuditLog` utility function.

Example sensitive actions:

- User login
- User profile update
- User account deletion
- User block
- User unblock
- User promotion
- User demotion

Each action is saved in the `auditlogs` MongoDB collection.

## How to Make First Admin

By default, all registered users are created as normal users.

role: "user"

To create the first admin, manually update one user in MongoDB Compass:

{
  "role": "admin"
}

After updating the role, login again with that user account and use the new JWT token.

## Testing Flow in Postman

1. Register a new user using `/api/auth/register`.
2. Login using `/api/auth/login`.
3. Copy the JWT token from the login response.
4. Use the token to update the profile using `/api/users/profile`.
5. Check the MongoDB `auditlogs` collection.
6. Delete the profile if needed using `/api/users/profile`.
7. Register another user.
8. Go to MongoDB Compass.
9. Manually update that user role from `user` to `admin`.
10. Login again with the admin user to get a fresh admin token.
11. Use the admin token in the Authorization header.
12. Test audit log routes:
    - Get all logs
    - Get single log
    - Filter logs by user
    - Filter logs by action
    - Filter logs by date range

## Example Postman Authorization Header

Authorization: Bearer your_admin_token_here

## Error Responses

### No Token Provided

{
  "success": false,
  "message": "Access denied. No token provided."
}

### Invalid or Expired Token

{
  "success": false,
  "message": "Invalid or expired token"
}

### Admin Only Route

{
  "success": false,
  "message": "Access denied. Admin only route."
}

### User Not Found

{
  "success": false,
  "message": "User not found"
}

### Audit Log Not Found

{
  "success": false,
  "message": "Audit log not found"
}

### Invalid Login Credentials

{
  "success": false,
  "message": "Invalid email or password"
}

### Blocked User Login

{
  "success": false,
  "message": "Your account is blocked. Please contact admin."
}

## Important Notes

- Passwords are securely hashed using bcryptjs.
- JWT token contains user ID and role.
- Audit log routes are protected using authentication and role-check middleware.
- Only admin users can view audit logs.
- Audit logs are useful for security, monitoring, and accountability.
- Logs help track who performed an action and when it happened.
- Sensitive actions should always be logged.
- Password field is excluded when fetching user details.
- The audit log creation function handles errors safely and does not stop the main request.

## Sample package.json Scripts

{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}

## Future Improvements

- Add pagination for audit logs
- Add search by user email
- Add filter by resource type
- Add filter by IP address
- Add export logs as CSV
- Add soft delete for users instead of permanent delete
- Add admin dashboard for viewing logs
- Add log severity levels such as info, warning, and critical
- Add automatic cleanup for old logs
- Add email alerts for critical actions
- Add rate limiting for login endpoint
- Add refresh token functionality
- Add more roles such as manager, moderator, or auditor

## Conclusion

This project demonstrates how to build an activity log and audit trail system using Node.js, Express.js, MongoDB, JWT, and Mongoose. It shows how to record sensitive actions, store them in a database, and allow only admin users to view and filter logs. This project is useful for learning backend security, monitoring, accountability, admin access control, and real-world audit logging practices.