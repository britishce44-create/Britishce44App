import { Course, Service, DatabaseSchema } from "./types";

export const initialCourses: Course[] = [
  {
    id: "c_ielts",
    title: "IELTS Academic & General Placement Mastery",
    category: "Languages",
    description: "Intensive 4-skill preparation highlighting speaking, academic syntax, advanced listening, and vocabulary structures for Band 7.5+ scores.",
    duration: "8 Weeks",
    difficulty: "All Levels",
    lessons: 32
  },
  {
    id: "c_cambridge",
    title: "Cambridge English: Advanced Suite (C1 - CEFR)",
    category: "Languages",
    description: "Elite language program for professional communication and university entrance. Focuses on advanced grammar, phonetics, and speech patterns.",
    duration: "12 Weeks",
    difficulty: "Advanced",
    lessons: 48
  },
  {
    id: "c1",
    title: "Complete PHP 8.x Web Development Suite",
    category: "Development",
    description: "Master modern dynamic web applications, secure server administration, and PDO parameterization with dynamic templating.",
    duration: "10 Weeks",
    difficulty: "Beginner",
    lessons: 40
  },
  {
    id: "c2",
    title: "SQL Schema Design & Relational Constraints",
    category: "Database",
    description: "Learn robust logical data modeling, relational keys, custom indexing, and high-performance parameterized PDO querying.",
    duration: "6 Weeks",
    difficulty: "Intermediate",
    lessons: 24
  },
  {
    id: "c_corp",
    title: "Corporate Technical Communication & Business Admin",
    category: "Languages",
    description: "Targeted language and management consulting modules developed for professional institutes, digital startups, and enterprises.",
    duration: "5 Weeks",
    difficulty: "Intermediate",
    lessons: 20
  },
  {
    id: "c4",
    title: "Web Security Headers & User Session Guard",
    category: "Security",
    description: "Implement high-grade hashing algorithms (Argon2id), CSRF token validations, SQL-injection filters, and secure auth systems.",
    duration: "4 Weeks",
    difficulty: "Advanced",
    lessons: 16
  }
];

export const initialServices: Service[] = [
  {
    id: "s1",
    name: "Enterprise PHP Core Integration",
    price: "£499",
    deliveryTime: "7 Days",
    description: "Complete porting of static layouts to robust PHP architectures with fully independent MVC routing.",
    features: [
      "Custom procedural or OOP router",
      "Unified header / footer templates",
      "Security headers & content protection",
      "Strict sanitization logic"
    ]
  },
  {
    id: "s2",
    name: "PDO Relational Database Schema Setup",
    price: "£299",
    deliveryTime: "4 Days",
    description: "Clean data migrations with parameterized PDO statements to prevent any unauthorized injections.",
    features: [
      "Optimal table schemas & foreign keys",
      "Secure config.php implementation",
      "Automatic failover alerts",
      "Dynamic data binding"
    ]
  },
  {
    id: "s3",
    name: "Secure Authentication & Sessions",
    price: "£399",
    deliveryTime: "5 Days",
    description: "Protected login, user signup, role control, dynamic access, and dynamic CSRF token validating.",
    features: [
      "Salted argon2id passwords hashing",
      "HTTP-only cookies & strict sessions",
      "Multi-level privilege levels",
      "Auto lockout mechanisms"
    ]
  }
];

export const initialSchemas: DatabaseSchema[] = [
  {
    id: "t1",
    tableName: "users",
    fields: [
      { name: "id", type: "INT", lengthOrValues: "11", isPrimaryKey: true, isAutoIncrement: true, isNullable: false },
      { name: "username", type: "VARCHAR", lengthOrValues: "50", isPrimaryKey: false, isAutoIncrement: false, isNullable: false },
      { name: "email", type: "VARCHAR", lengthOrValues: "100", isPrimaryKey: false, isAutoIncrement: false, isNullable: false },
      { name: "password_hash", type: "VARCHAR", lengthOrValues: "255", isPrimaryKey: false, isAutoIncrement: false, isNullable: false },
      { name: "role", type: "VARCHAR", lengthOrValues: "20", isPrimaryKey: false, isAutoIncrement: false, isNullable: false },
      { name: "created_at", type: "TIMESTAMP", lengthOrValues: "CURRENT_TIMESTAMP", isPrimaryKey: false, isAutoIncrement: false, isNullable: false }
    ]
  },
  {
    id: "t2",
    tableName: "contact_messages",
    fields: [
      { name: "id", type: "INT", lengthOrValues: "11", isPrimaryKey: true, isAutoIncrement: true, isNullable: false },
      { name: "full_name", type: "VARCHAR", lengthOrValues: "100", isPrimaryKey: false, isAutoIncrement: false, isNullable: false },
      { name: "email", type: "VARCHAR", lengthOrValues: "100", isPrimaryKey: false, isAutoIncrement: false, isNullable: false },
      { name: "subject", type: "VARCHAR", lengthOrValues: "150", isPrimaryKey: false, isAutoIncrement: false, isNullable: true },
      { name: "message", type: "TEXT", lengthOrValues: "", isPrimaryKey: false, isAutoIncrement: false, isNullable: false },
      { name: "submitted_at", type: "TIMESTAMP", lengthOrValues: "CURRENT_TIMESTAMP", isPrimaryKey: false, isAutoIncrement: false, isNullable: false }
    ]
  }
];

export const sampleStaticHtml = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Britishce44 Portal Client Page</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header>
        <div class="logo">Britishce44 Digital</div>
        <nav>
            <a href="index.html">Home</a>
            <a href="services.html">Services</a>
            <a href="contact.html">Contact</a>
        </nav>
    </header>

    <main class="container">
        <h1>Welcome to the Britishce44 online presence</h1>
        <p>Your premium digital education and professional consultancy workspace.</p>
        
        <form class="booking-form" action="submit.html" method="POST">
            <input type="text" name="name" placeholder="Full Name" required>
            <input type="email" name="email" placeholder="Email Address" required>
            <textarea name="message" placeholder="Describe your digital requirement"></textarea>
            <button type="submit">Submit Request</button>
        </form>
    </main>

    <footer>
        <p>&copy; 2026 Britishce44 Online Digital Platform. All rights reserved.</p>
    </footer>
</body>
</html>`;
