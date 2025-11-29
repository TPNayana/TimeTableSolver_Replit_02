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

  // Physics Department Teachers
  const drPhysics = await storage.createTeacher({
    name: "Dr. Physics",
    email: "physics@university.edu",
    department: "PHY",
  });

  const profQM = await storage.createTeacher({
    name: "Prof. QM",
    email: "qm@university.edu",
    department: "PHY",
  });

  // Chemistry Department Teachers
  const drChemistry = await storage.createTeacher({
    name: "Dr. Chemistry",
    email: "chemistry@university.edu",
    department: "CHEM",
  });

  const profOrganic = await storage.createTeacher({
    name: "Prof. Organic",
    email: "organic@university.edu",
    department: "CHEM",
  });

  // Biology Department Teachers
  const drBiology = await storage.createTeacher({
    name: "Dr. Biology",
    email: "biology@university.edu",
    department: "BIO",
  });

  const profMolecular = await storage.createTeacher({
    name: "Prof. Molecular",
    email: "molecular@university.edu",
    department: "BIO",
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

  // Physics Student Groups
  const phy3a = await storage.createStudentGroup({
    name: "PHY-3A",
    department: "PHY",
    yearLevel: 3,
  });

  const phy2b = await storage.createStudentGroup({
    name: "PHY-2B",
    department: "PHY",
    yearLevel: 2,
  });

  // Chemistry Student Groups
  const chem3a = await storage.createStudentGroup({
    name: "CHEM-3A",
    department: "CHEM",
    yearLevel: 3,
  });

  const chem2a = await storage.createStudentGroup({
    name: "CHEM-2A",
    department: "CHEM",
    yearLevel: 2,
  });

  // Biology Student Groups
  const bio3b = await storage.createStudentGroup({
    name: "BIO-3B",
    department: "BIO",
    yearLevel: 3,
  });

  const bio2a = await storage.createStudentGroup({
    name: "BIO-2A",
    department: "BIO",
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

  // Physics Courses
  const mechanics = await storage.createCourse({
    name: "Classical Mechanics",
    code: "PHY101",
    department: "PHY",
    duration: 1,
  });

  const waves = await storage.createCourse({
    name: "Waves and Oscillations",
    code: "PHY201",
    department: "PHY",
    duration: 1,
  });

  const quantumMechanics = await storage.createCourse({
    name: "Quantum Mechanics",
    code: "PHY301",
    department: "PHY",
    duration: 1,
  });

  const thermodynamics = await storage.createCourse({
    name: "Thermodynamics",
    code: "PHY401",
    department: "PHY",
    duration: 1,
  });

  // Chemistry Courses
  const generalChemistry = await storage.createCourse({
    name: "General Chemistry",
    code: "CHEM101",
    department: "CHEM",
    duration: 1,
  });

  const organicChemistry = await storage.createCourse({
    name: "Organic Chemistry",
    code: "CHEM201",
    department: "CHEM",
    duration: 1,
  });

  const physicalChemistry = await storage.createCourse({
    name: "Physical Chemistry",
    code: "CHEM301",
    department: "CHEM",
    duration: 1,
  });

  const analyticalChemistry = await storage.createCourse({
    name: "Analytical Chemistry",
    code: "CHEM401",
    department: "CHEM",
    duration: 1,
  });

  // Biology Courses
  const cellBiology = await storage.createCourse({
    name: "Cell Biology",
    code: "BIO101",
    department: "BIO",
    duration: 1,
  });

  const genetics = await storage.createCourse({
    name: "Genetics",
    code: "BIO201",
    department: "BIO",
    duration: 1,
  });

  const molecularBiology = await storage.createCourse({
    name: "Molecular Biology",
    code: "BIO301",
    department: "BIO",
    duration: 1,
  });

  const ecology = await storage.createCourse({
    name: "Ecology",
    code: "BIO401",
    department: "BIO",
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

  // Physics Classes
  await storage.createClass({
    courseId: mechanics.id,
    teacherId: drPhysics.id,
    studentGroupId: phy3a.id,
    day: "Monday",
    startTime: "11:00",
    endTime: "12:00",
    hasConflict: false,
  });

  await storage.createClass({
    courseId: waves.id,
    teacherId: profQM.id,
    studentGroupId: phy2b.id,
    day: "Tuesday",
    startTime: "10:00",
    endTime: "11:00",
    hasConflict: false,
  });

  await storage.createClass({
    courseId: quantumMechanics.id,
    teacherId: profQM.id,
    studentGroupId: phy3a.id,
    day: "Wednesday",
    startTime: "14:00",
    endTime: "15:00",
    hasConflict: false,
  });

  await storage.createClass({
    courseId: thermodynamics.id,
    teacherId: drPhysics.id,
    studentGroupId: phy2b.id,
    day: "Thursday",
    startTime: "09:00",
    endTime: "10:00",
    hasConflict: false,
  });

  // Chemistry Classes
  await storage.createClass({
    courseId: generalChemistry.id,
    teacherId: drChemistry.id,
    studentGroupId: chem3a.id,
    day: "Monday",
    startTime: "14:00",
    endTime: "15:00",
    hasConflict: false,
  });

  await storage.createClass({
    courseId: organicChemistry.id,
    teacherId: profOrganic.id,
    studentGroupId: chem2a.id,
    day: "Tuesday",
    startTime: "14:00",
    endTime: "15:00",
    hasConflict: false,
  });

  await storage.createClass({
    courseId: physicalChemistry.id,
    teacherId: drChemistry.id,
    studentGroupId: chem3a.id,
    day: "Wednesday",
    startTime: "10:00",
    endTime: "11:00",
    hasConflict: false,
  });

  await storage.createClass({
    courseId: analyticalChemistry.id,
    teacherId: profOrganic.id,
    studentGroupId: chem2a.id,
    day: "Thursday",
    startTime: "11:00",
    endTime: "12:00",
    hasConflict: false,
  });

  // Biology Classes
  await storage.createClass({
    courseId: cellBiology.id,
    teacherId: drBiology.id,
    studentGroupId: bio3b.id,
    day: "Monday",
    startTime: "15:00",
    endTime: "16:00",
    hasConflict: false,
  });

  await storage.createClass({
    courseId: genetics.id,
    teacherId: profMolecular.id,
    studentGroupId: bio2a.id,
    day: "Tuesday",
    startTime: "11:00",
    endTime: "12:00",
    hasConflict: false,
  });

  await storage.createClass({
    courseId: molecularBiology.id,
    teacherId: profMolecular.id,
    studentGroupId: bio3b.id,
    day: "Wednesday",
    startTime: "11:00",
    endTime: "12:00",
    hasConflict: false,
  });

  await storage.createClass({
    courseId: ecology.id,
    teacherId: drBiology.id,
    studentGroupId: bio2a.id,
    day: "Friday",
    startTime: "14:00",
    endTime: "15:00",
    hasConflict: false,
  });

  console.log("Database seeded successfully!");
}
