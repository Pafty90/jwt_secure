# Project Overview

In this project implemented a secure JWT authentication system using React for the frontend and Django with Django REST Framework for the backend.

---

## Authentication Architecture

- The access token is stored in the React application state.

- The refresh token is stored securely by the Django server in an HttpOnly cookie, which helps protect it from XSS attacks.

- JWT handling is implemented using Simple JWT for Django REST Framework.

---

## Tech Stack

- Frontend: React

- Backend: Django

- API Framework: Django REST Framework

- Authentication: Simple JWT
