# Event Management System - Project Report

## 1. Abstract

The **Event Horizon Management System** is a modern, comprehensive web application designed to streamline the complex process of event planning, discovery, and booking. In an industry often fragmented across multiple platforms, this system provides a centralized hub where users can seamlessly browse various event categories—ranging from corporate conferences and weddings to music festivals and sports tournaments—and manage their bookings in real-time.

Built with a robust **React.js** frontend and powered by **Vite** for optimal performance, the application emphasizes a premium user experience through responsive design, intuitive navigation, and fluid animations. It addresses the core needs of both event organizers and attendees by offering features such as advanced event filtering, secure authentication, interactive dashboards, and automated ticket generation. This project serves as a scalable solution to modern event management challenges, ensuring efficiency, accessibility, and user satisfaction.

---

## 2. Project Requirements

### 2.1 Functional Requirements

These requirements define the specific behaviors and functions the system must support.

#### **User Authentication & Authorization**
*   **Registration**: Users must be able to create an account using their name, email, and password.
*   **Login**: Secure login functionality with validation.
*   **Role-Based Access Control (RBAC)**: Distinct access levels for:
    *   **Users**: Can browse events, book tickets, and view their dashboard.
    *   **Admins**: Can access the admin dashboard to view analytics, manage users, and oversee bookings.
*   **Session Management**: Persistent login sessions using local storage/context API.

#### **Event Discovery & Management**
*   **Event Listing**: Display a comprehensive list of events with details such as title, date, location, price, and category.
*   **Advanced Search & Filtering**:
    *   **Search Bar**: Allow users to find events by name or location.
    *   **Filters**: Filter events by Category (e.g., Music, Tech), Budget Range, Guest Count, and Date.
    *   **Sorting**: Sort results by Price (Low/High) or Popularity.
*   **Event Details**: Dedicated pages for each event showcasing descriptions, pricing packages (Basic/Standard/Premium), and galleries.

#### **Booking System**
*   **Booking Flow**: A streamlined process for users to select an event and confirm their booking.
*   **Ticket Generation**: Automatic generation of digital tickets with a QR code and event summary upon successful booking.
*   **Validation**: Ensure users cannot book duplicate events or exceed available seat limits.

#### **User Dashboard**
*   **Booking History**: View a list of past and upcoming bookings.
*   **Downloadable Tickets**: Option to download tickets as PDF files.
*   **Profile Management**: View and update user profile information.

#### **Interactive Features**
*   **Contact Form**: A robust inquiry form with real-time validation for specific event planning requests.
*   **Newsletter Subscription**: Input for users to subscribe to updates.
*   **Reviews & Testimonials**: Display user feedback and ratings (e.g., 5-star rating system).

#### **Admin Dashboard (Frontend Implementation)**
*   **Analytics**: Visual charts representing Total Revenue, User Growth, and Booking Trends.
*   **Management Controls**: Interface for adding or editing event mock data.

---

### 2.2 Non-Functional Requirements

These requirements define the quality attributes of the system.

*   **Performance**:
    *   The application should load the initial paint within 2 seconds on standard 4G networks.
    *   Animations must run at 60fps to ensure a smooth scrolling experience.
    *   State updates (filtering, searching) should appear instantaneous (<200ms).
*   **Scalability**:
    *   The modular component architecture (Atomic Design principles) allows for easy addition of new features without refactoring the entire codebase.
*   **Usability (UI/UX)**:
    *   **Responsive Design**: The interface must be fully functional and aesthetically pleasing on Mobile, Tablet, and Desktop resolutions.
    *   **Accessibility**: High contrast ratios (Dark/Light mode) and semantic HTML structure.
    *   **Aesthetics**: Use of modern design trends like Glassmorphism, Gradients, and Micro-interactions (Hover effects, Loading skeletons).
*   **Reliability**:
    *   Form validation must prevent invalid data submission.
    *   Error handling for failed API calls or navigation errors (e.g., 404 pages).
*   **Security**:
    *   Passwords should be handled securely (simulated in frontend via context).
    *   Protected routes prevent unauthorized access to the Dashboard and Booking pages.

---

### 2.3 System Requirements

The hardware and software environments required to develop and run the application.

#### **Software Requirements**
*   **Operating System**: Windows, macOS, or Linux.
*   **Runtime Environment**: Node.js (v14.0.0 or higher).
*   **Package Manager**: npm (v6.0.0 or higher) or yarn.
*   **Browser**: Modern web browsers (Chrome, Firefox, Edge, Safari) with JavaScript enabled.
*   **Code Editor**: VS Code (recommended).

#### **Development Stack**
*   **Frontend Framework**: React.js (v18+) driven by Vite.
*   **Styling Engine**: Tailwind CSS (for utility-first styling).
*   **Animation Libraries**: Framer Motion, GSAP, AOS.
*   **Routing**: React Router DOM (v6).
*   **Icons**: React Icons (FontAwesome/Material Design wrappers).
