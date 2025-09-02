A simple React-based authentication system with:

✅ Registration form

✅ Login form

✅ Dashboard with navigation & nested routes

This project demonstrates form validation, routing, and component reusability in React.

🚀 Features

🔑 Login Page

Username & password validation

Client-side error handling

Redirects to Dashboard after successful login

Link to Register for new users

📝 Registration Page

Fields: Full Name, Username, Email, Phone Number, Password, Confirm Password

Validations:

Full Name → cannot be empty

Username → at least 6 characters, letters/numbers only

Email → must end with @gmail.com

Phone Number → 10 digits, starts with 6–9

Password → at least 6 chars, must include uppercase, lowercase, number, and special char

Confirm Password → must match password

Redirects to Dashboard after successful registration

📊 Dashboard

Displays a header (with Child component from context)

Navigation links: Home, About Us, Contact Us, Services, Feedback

Uses Outlet from React Router to load child routes dynamically

🛠️ Tech Stack

React (with Hooks: useState, useContext, useNavigate)

React Router DOM (for routing & nested routes)

CSS (custom styles for each page)

📌 Usage Flow

Register → Enter valid details → Redirects to Dashboard

Login → Enter valid username/password → Redirects to Dashboard

Dashboard → Navigate between Home, About Us, Contact Us, Services, Feedback

🔄 Future Improvements

Connect with backend (Spring Boot / Node.js + PostgreSQL)

Add JWT authentication

Store registered users in database instead of client memory

Add Forgot Password feature

Improve UI with Material UI or TailwindCSS

👩‍💻 Author

Parlapalli Jeevana Reddy

📌 Full Stack Developer | React | Java | Spring Boot

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
