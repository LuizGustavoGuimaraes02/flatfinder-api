# FlatFinder API

A RESTful server-side API for the **FlatFinder** application, developed with Node.js, Express, MongoDB, and Mongoose.

The API allows users to register and authenticate, manage rental flats, add or remove favourite flats, and exchange messages related to listed properties.

This project was developed as part of the **FlatFinder Server-Side API Project**.

---

## Features

- User registration and login
- Password hashing with bcrypt
- JWT-based authentication
- Role-based authorization
- User management
- Flat management
- Flat ownership control
- Favourite flats management
- Messaging related to flats
- MongoDB integration with Mongoose
- Development seed data
- Development and production environment support
- Protected API endpoints

---

## Technologies

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- dotenv
- Nodemon

---

## Project Structure

```text
flatfinder-api/
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── usersController.js
│   │   ├── flatsController.js
│   │   └── messagesController.js
│   │
│   ├── middleware/
│   │   └── auth.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Flat.js
│   │   └── Message.js
│   │
│   ├── routes/
│   │   ├── users.js
│   │   └── flats.js
│   │
│   ├── seed/
│   │   └── seed.js
│   │
│   ├── app.js
│   └── server.js
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

---

# Installation

## 1. Clone the repository

```bash
git clone https://github.com/LuizGustavoGuimaraes02/flatfinder-api.git
```

## 2. Navigate to the project directory

```bash
cd flatfinder-api
```

## 3. Install dependencies

```bash
npm install
```

---

# Environment Variables

Create a `.env` file in the root directory.

Use `.env.example` as a reference.

Example:

```env
NODE_ENV=development
PORT=3000

MONGODB_URI=
JWT_SECRET=
```

### Environment variables

| Variable | Description |
| --- | --- |
| `NODE_ENV` | Application environment (`development` or `production`) |
| `PORT` | Port used by the Express server |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign and verify JWT tokens |

> Never commit the `.env` file or expose database credentials and JWT secrets publicly.

---

# Running the Application

## Development

Run the application using Nodemon:

```bash
npm run dev
```

Nodemon automatically restarts the server whenever source files are changed.

The API runs by default at:

```text
http://localhost:3000
```

## Production

Run:

```bash
npm start
```

---

# Development Seed

The project includes a seed script to populate the development database with sample data.

Make sure your environment is:

```env
NODE_ENV=development
```

Then run:

```bash
npm run seed
```

The seed script clears the existing development Users, Flats, and Messages before inserting fresh sample data.

For safety, the seed script is prevented from running when:

```env
NODE_ENV=production
```

After running the seed, start the API again:

```bash
npm run dev
```

## Development Accounts

### Administrator

```text
Email: admin@example.com
Password: 123456
```

### Regular User

```text
Email: user@example.com
Password: 123456
```

The seed also creates:

- A sample Flat in Vancouver
- The administrator as the Flat owner
- A sample Message sent by the regular user

> These credentials are intended only for development and testing.

---

# Authentication

The API uses **JSON Web Tokens (JWT)** for authentication.

After logging in through:

```http
POST /users/login
```

the server returns:

```json
{
  "token": "your-jwt-token"
}
```

For protected endpoints, send the token in the `Authorization` header:

```text
Authorization: Bearer YOUR_TOKEN
```

JWT tokens expire after **1 day**.

---

# API Endpoints

## Users

### Register User

```http
POST /users/register
```

Authentication: **Not required**

Example body:

```json
{
  "email": "john@example.com",
  "password": "123456",
  "firstName": "John",
  "lastName": "Doe",
  "birthDate": "2000-01-01"
}
```

The password is hashed with bcrypt before being stored in MongoDB.

---

### Login

```http
POST /users/login
```

Authentication: **Not required**

Example:

```json
{
  "email": "john@example.com",
  "password": "123456"
}
```

Successful authentication returns a JWT.

---

### Get All Users

```http
GET /users
```

Authentication: **Required**

Authorization: **Administrator only**

Returns all registered users without exposing their passwords.

---

### Get User by ID

```http
GET /users/:id
```

Authentication: **Required**

Example:

```text
GET /users/USER_ID
```

---

### Update User

```http
PATCH /users/:id
```

Authentication: **Required**

Authorization:

- Account owner
- Administrator

Example body:

```json
{
  "firstName": "Updated Name"
}
```

Regular users cannot promote themselves to administrators through this endpoint.

---

### Delete User

```http
DELETE /users/:id
```

Authentication: **Required**

Authorization:

- Account owner
- Administrator

---

## Favourite Flats

### Add Flat to Favourites

```http
POST /users/favourites/:flatId
```

Authentication: **Required**

The authenticated user is identified from the JWT.

Example:

```text
POST /users/favourites/FLAT_ID
```

The Flat ID is added to the user's `favouriteFlats` list.

---

### Remove Flat from Favourites

```http
DELETE /users/favourites/:flatId
```

Authentication: **Required**

Example:

```text
DELETE /users/favourites/FLAT_ID
```

The Flat ID is removed from the authenticated user's `favouriteFlats` list.

---

# Flats

### Get All Flats

```http
GET /flats
```

Authentication: **Required**

Returns the available Flat records.

---

### Add Flat

```http
POST /flats
```

Authentication: **Required**

Example body:

```json
{
  "city": "Vancouver",
  "streetName": "Robson Street",
  "streetNumber": 1000,
  "areaSize": 65,
  "hasAc": true,
  "yearBuilt": 2018,
  "rentPrice": 2200,
  "dateAvailable": "2026-09-01"
}
```

The client does **not** need to provide an `ownerId`.

The owner is automatically identified from the authenticated user's JWT:

```text
JWT
 ↓
userId
 ↓
ownerId
```

---

### Get Flat by ID

```http
GET /flats/:id
```

Authentication: **Required**

Example:

```text
GET /flats/FLAT_ID
```

---

### Update Flat

```http
PATCH /flats/:id
```

Authentication: **Required**

Authorization: **Flat owner only**

Example body:

```json
{
  "rentPrice": 2350
}
```

Only the fields provided in the request are updated.

The `ownerId` cannot be changed through this endpoint.

---

### Delete Flat

```http
DELETE /flats/:id
```

Authentication: **Required**

Authorization: **Flat owner only**

---

# Messages

### Add Message

```http
POST /flats/:id/messages
```

Authentication: **Required**

`:id` represents the Flat ID.

Example body:

```json
{
  "content": "Is this flat still available?"
}
```

The client does not provide `senderId`.

The sender is automatically identified from the JWT:

```text
JWT
 ↓
userId
 ↓
senderId
```

---

### Get All Messages for a Flat

```http
GET /flats/:id/messages
```

Authentication: **Required**

Authorization: **Flat owner only**

Returns the messages associated with the specified Flat.

---

### Get Messages from a Specific Sender

```http
GET /flats/:id/messages/:senderId
```

Authentication: **Required**

Authorization: **Message sender**

The authenticated user's ID must match the `senderId` provided in the URL.

Example:

```text
GET /flats/FLAT_ID/messages/USER_ID
```

---

# Data Models

## User

The User model contains:

```text
email
password
firstName
lastName
birthDate
isAdmin
favouriteFlats
createdAt
updatedAt
```

Passwords are stored as bcrypt hashes.

`favouriteFlats` contains references to Flat documents.

---

## Flat

The Flat model contains:

```text
city
streetName
streetNumber
areaSize
hasAc
yearBuilt
rentPrice
dateAvailable
ownerId
createdAt
updatedAt
```

`ownerId` references the User who created the Flat.

---

## Message

The Message model contains:

```text
content
flatId
senderId
createdAt
updatedAt
```

`flatId` references the related Flat.

`senderId` references the User who sent the message.

---

# Authorization Rules

The API distinguishes between authentication and authorization.

## Administrator

Administrators can:

- Retrieve all users
- Update user accounts
- Delete user accounts

## Account Owner

Users can:

- Update their own account
- Delete their own account
- Manage their favourite Flats

## Flat Owner

Flat owners can:

- Update their own Flats
- Delete their own Flats
- View messages associated with their Flats

## Message Sender

Message senders can retrieve their own messages associated with a specific Flat.

---

# Security

The application implements several security practices:

- Passwords are hashed using bcrypt.
- Plain-text passwords are never stored in MongoDB.
- Password hashes are not returned in API responses.
- Protected routes require JWT authentication.
- JWT tokens expire after one day.
- Authorization rules restrict sensitive operations.
- Flat ownership is obtained from the authenticated user.
- Message sender IDs are obtained from the authenticated user.
- Users cannot promote themselves to administrator through the update endpoint.
- Environment secrets are stored in `.env`.
- `.env` is excluded from version control.
- Development seed execution is blocked in production.

---

# HTTP Status Codes

| Status | Description |
| --- | --- |
| `200 OK` | Request completed successfully |
| `201 Created` | Resource created successfully |
| `400 Bad Request` | Invalid or missing request data |
| `401 Unauthorized` | Authentication required, invalid credentials, or invalid token |
| `403 Forbidden` | Authenticated user does not have permission |
| `404 Not Found` | Requested resource was not found |
| `409 Conflict` | Resource conflict, such as an already registered email |
| `500 Internal Server Error` | Unexpected server error |

---

# Testing with Postman

The API can be tested using Postman or another API client.

A recommended testing flow is:

1. Run the development seed.
2. Start the API.
3. Login using one of the development accounts.
4. Copy the returned JWT.
5. Add the JWT using **Authorization → Bearer Token**.
6. Test protected User endpoints.
7. Create and retrieve Flats.
8. Add and remove favourite Flats.
9. Send Messages related to Flats.
10. Login with different users to test authorization restrictions.

Example development workflow:

```bash
npm run seed
npm run dev
```

Then login with:

```json
{
  "email": "admin@example.com",
  "password": "123456"
}
```

or:

```json
{
  "email": "user@example.com",
  "password": "123456"
}
```

---

# Available Scripts

```bash
npm run dev
```

Starts the development server using Nodemon.

```bash
npm start
```

Starts the application using Node.js.

```bash
npm run seed
```

Resets and populates the development database with sample data.

---

# Author

**Luiz Gustavo Guimaraes**

Full Stack Development Student

---

# License

This project was developed for educational purposes as part of the **FlatFinder Server-Side API Project**.