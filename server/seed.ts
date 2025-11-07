import { storage } from "./storage";

export async function seedData() {
  // Check if data already exists
  const existingTeachers = await storage.getAllTeachers();
  if (existingTeachers.length > 0) {
    console.log("Database already seeded, skipping...");
    return;
  }

  console.log("Seeding database with initial data...");

  // Create teachers
  const drSmith = await storage.createTeacher({
    name: "Dr. Smith",
    email: "smith@university.edu",
    department: "CS",
  });

  const profJohnson = await storage.createTeacher({
    name: "Prof. Johnson",
    email: "johnson@university.edu",
    department: "MATH",
  });

  const drWilliams = await storage.createTeacher({
    name: "Dr. Williams",
    email: "williams@university.edu",
    department: "MATH",
  });

  const profBrown = await storage.createTeacher({
    name: "Prof. Brown",
    email: "brown@university.edu",
    department: "CS",
  });

  // Create student groups
  const cs3a = await storage.createStudentGroup({
    name: "CS-3A",
    department: "CS",
    yearLevel: 3,
  });

  const cs3b = await storage.createStudentGroup({
    name: "CS-3B",
    department: "CS",
    yearLevel: 3,
  });

  const cs4a = await storage.createStudentGroup({
    name: "CS-4A",
    department: "CS",
    yearLevel: 4,
  });

  const math2b = await storage.createStudentGroup({
    name: "MATH-2B",
    department: "MATH",
    yearLevel: 2,
  });

  // Create courses
  const dataStructures = await storage.createCourse({
    name: "Data Structures",
    code: "CS201",
    department: "CS",
    duration: 1,
  });

  const algorithms = await storage.createCourse({
    name: "Algorithms",
    code: "CS202",
    department: "CS",
    duration: 1,
  });

  const databaseSystems = await storage.createCourse({
    name: "Database Systems",
    code: "CS301",
    department: "CS",
    duration: 1,
  });

  const computerNetworks = await storage.createCourse({
    name: "Computer Networks",
    code: "CS401",
    department: "CS",
    duration: 1,
  });

  const calculus = await storage.createCourse({
    name: "Calculus II",
    code: "MATH202",
    department: "MATH",
    duration: 1,
  });

  const linearAlgebra = await storage.createCourse({
    name: "Linear Algebra",
    code: "MATH301",
    department: "MATH",
    duration: 1,
  });

  // Create classes
  await storage.createClass({
    courseId: dataStructures.id,
    teacherId: drSmith.id,
    studentGroupId: cs3a.id,
    day: "Monday",
    startTime: "09:00",
    endTime: "10:00",
    hasConflict: false,
  });

  await storage.createClass({
    courseId: calculus.id,
    teacherId: profJohnson.id,
    studentGroupId: math2b.id,
    day: "Monday",
    startTime: "10:00",
    endTime: "11:00",
    hasConflict: false,
  });

  await storage.createClass({
    courseId: databaseSystems.id,
    teacherId: drSmith.id,
    studentGroupId: cs4a.id,
    day: "Tuesday",
    startTime: "09:00",
    endTime: "10:00",
    hasConflict: false,
  });

  await storage.createClass({
    courseId: linearAlgebra.id,
    teacherId: drWilliams.id,
    studentGroupId: cs3a.id,
    day: "Wednesday",
    startTime: "11:00",
    endTime: "12:00",
    hasConflict: false,
  });

  await storage.createClass({
    courseId: computerNetworks.id,
    teacherId: profBrown.id,
    studentGroupId: cs4a.id,
    day: "Thursday",
    startTime: "14:00",
    endTime: "15:00",
    hasConflict: false,
  });

  await storage.createClass({
    courseId: algorithms.id,
    teacherId: drSmith.id,
    studentGroupId: cs3b.id,
    day: "Friday",
    startTime: "10:00",
    endTime: "11:00",
    hasConflict: false,
  });

  console.log("Database seeded successfully!");
}
