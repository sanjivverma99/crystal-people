export const demoUsers = [
  {
    id: 1,
    name: "Sanjiv Verma",
    email: "manager@crystal.com",
    password: "manager123",
    role: "manager",
    designation: "HR Manager",
    initials: "SV",
  },
  {
    id: 2,
    name: "Rahul Sharma",
    email: "employee@crystal.com",
    password: "employee123",
    role: "employee",
    designation: "Software Developer",
    initials: "RS",
  },
];

export const employees = [
  { id: 2, name: "Rahul Sharma", email: "employee@crystal.com", designation: "Software Developer", department: "Engineering" },
  { id: 3, name: "Priya Singh", email: "priya@crystal.com", designation: "UI/UX Designer", department: "Design" },
  { id: 4, name: "Amit Kumar", email: "amit@crystal.com", designation: "Frontend Developer", department: "Engineering" },
  { id: 5, name: "Neha Gupta", email: "neha@crystal.com", designation: "Backend Developer", department: "Engineering" },
  { id: 6, name: "Vikash Roy", email: "vikash@crystal.com", designation: "QA Engineer", department: "Quality" },
  { id: 7, name: "Anjali Das", email: "anjali@crystal.com", designation: "HR Executive", department: "Human Resources" },
  { id: 8, name: "Rohit Verma", email: "rohit@crystal.com", designation: "Software Developer", department: "Engineering" },
  ...Array.from({ length: 13 }, (_, i) => ({
    id: i + 9,
    name: `Employee ${i + 2}`,
    email: `employee${i + 2}@crystal.com`,
    designation: "Team Member",
    department: "Operations",
  })),
];