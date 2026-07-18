## Responsive Web Portfolio

A clean, modern, and responsive personal portfolio website built with HTML, CSS, JavaScript, and Node.js Serverless Functions.

## Features

- **Responsive Design:** Fully optimized for Desktop, Tablet, and Mobile screens.
- **Secure Contact Form:** Integrated with Node.js & Nodemailer via Vercel Serverless Functions.
- **Anti-Spam Protection:** Implemented Honeypot technique to prevent bot submissions without annoying users.
- **Smart Validation:** Real-time form input feedback for better User Experience (UX).

## Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES Modules)
- **Backend:** Node.js (Vercel Serverless Functions)
- **Email Service:** Nodemailer (SMTP Gmail)

## Libraries & UI Components

This project utilizes several third-party libraries (via CDN) to enhance aesthetics and the user experience:

- **Icons:** [Font Awesome](https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css) (For interactive icons on web components)
- **Typography:** [Google Fonts](https://fonts.googleapis.com/css2?family=Fira+Sans:wght@400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap) (Using Fira Sants fonts)
- **Alerts:** [SweetAlert2](https://unpkg.com/sweetalert/dist/sweetalert.min.js) (For modern form notification pop-ups)
- **Animations:** [Typed.js](https://unpkg.com/typed.js@3.0.0/dist/typed.umd.js) (Smart and smooth typewriter effect for headings)

## Security Best Practices

- Sensitive credentials like Gmail account and App Passwords are strictly hidden using `.env` variables.
- Repository is clean and safe from credentials leaks by utilizing `.gitignore`.
- Contact form is completely processed on the backend-side to prevent client-side source inspection.

## How to Run Locally

1. Clone this repository:
   ```bash
   git clone https://github.com/anggapriyadi/web-portfolio.git
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory and add your credentials:
   ```env
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-16-digit-app-password
   ```
4. Run using Vercel CLI:
   ```bash
   vercel dev
   ```

## Deployment

Hosted on [Vercel](https://vercel.com). Live preview: [web-portfolio-angga-priyadi.vercel.app](https://web-portfolio-angga-priyadi.vercel.app/)
