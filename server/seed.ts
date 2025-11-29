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

  // Engineering Department Teachers
  const drMechanical = await storage.createTeacher({
    name: "Dr. Mechanical",
    email: "mechanical@university.edu",
    department: "ME",
  });

  const profCivil = await storage.createTeacher({
    name: "Prof. Civil",
    email: "civil@university.edu",
    department: "CE",
  });

  const drElectrical = await storage.createTeacher({
    name: "Dr. Electrical",
    email: "electrical@university.edu",
    department: "EE",
  });

  const profElectronics = await storage.createTeacher({
    name: "Prof. Electronics",
    email: "electronics@university.edu",
    department: "Electronics",
  });

  const drChemical = await storage.createTeacher({
    name: "Dr. Chemical",
    email: "chemical@university.edu",
    department: "ChE",
  });

  const profAerospace = await storage.createTeacher({
    name: "Prof. Aerospace",
    email: "aerospace@university.edu",
    department: "AE",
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

  // Engineering Student Groups
  const me3a = await storage.createStudentGroup({
    name: "ME-3A",
    department: "ME",
    yearLevel: 3,
  });

  const ce2b = await storage.createStudentGroup({
    name: "CE-2B",
    department: "CE",
    yearLevel: 2,
  });

  const ee3a = await storage.createStudentGroup({
    name: "EE-3A",
    department: "EE",
    yearLevel: 3,
  });

  const electronics4a = await storage.createStudentGroup({
    name: "Electronics-4A",
    department: "Electronics",
    yearLevel: 4,
  });

  const che2a = await storage.createStudentGroup({
    name: "ChE-2A",
    department: "ChE",
    yearLevel: 2,
  });

  const ae3b = await storage.createStudentGroup({
    name: "AE-3B",
    department: "AE",
    yearLevel: 3,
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

  // Engineering Courses
  const thermodynamics = await storage.createCourse({
    name: "Thermodynamics",
    code: "ME101",
    department: "ME",
    duration: 1,
  });

  const mechanicsOfMaterials = await storage.createCourse({
    name: "Mechanics of Materials",
    code: "ME201",
    department: "ME",
    duration: 1,
  });

  const structuralAnalysis = await storage.createCourse({
    name: "Structural Analysis",
    code: "CE301",
    department: "CE",
    duration: 1,
  });

  const geotechnical = await storage.createCourse({
    name: "Geotechnical Engineering",
    code: "CE401",
    department: "CE",
    duration: 1,
  });

  const circuitTheory = await storage.createCourse({
    name: "Circuit Theory",
    code: "EE101",
    department: "EE",
    duration: 1,
  });

  const powerSystems = await storage.createCourse({
    name: "Power Systems",
    code: "EE301",
    department: "EE",
    duration: 1,
  });

  const digitalElectronics = await storage.createCourse({
    name: "Digital Electronics",
    code: "Electronics201",
    department: "Electronics",
    duration: 1,
  });

  const microcontrollers = await storage.createCourse({
    name: "Microcontrollers",
    code: "Electronics301",
    department: "Electronics",
    duration: 1,
  });

  const chemicalProcessing = await storage.createCourse({
    name: "Chemical Processing",
    code: "ChE201",
    department: "ChE",
    duration: 1,
  });

  const processControl = await storage.createCourse({
    name: "Process Control",
    code: "ChE301",
    department: "ChE",
    duration: 1,
  });

  const aerodynamics = await storage.createCourse({
    name: "Aerodynamics",
    code: "AE201",
    department: "AE",
    duration: 1,
  });

  const flightMechanics = await storage.createCourse({
    name: "Flight Mechanics",
    code: "AE301",
    department: "AE",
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

  // Engineering Department Classes
  await storage.createClass({
    courseId: thermodynamics.id,
    teacherId: drMechanical.id,
    studentGroupId: me3a.id,
    day: "Monday",
    startTime: "11:00",
    endTime: "12:00",
    hasConflict: false,
  });

  await storage.createClass({
    courseId: mechanicsOfMaterials.id,
    teacherId: drMechanical.id,
    studentGroupId: me3a.id,
    day: "Wednesday",
    startTime: "14:00",
    endTime: "15:00",
    hasConflict: false,
  });

  await storage.createClass({
    courseId: structuralAnalysis.id,
    teacherId: profCivil.id,
    studentGroupId: ce2b.id,
    day: "Tuesday",
    startTime: "10:00",
    endTime: "11:00",
    hasConflict: false,
  });

  await storage.createClass({
    courseId: geotechnical.id,
    teacherId: profCivil.id,
    studentGroupId: ce2b.id,
    day: "Thursday",
    startTime: "09:00",
    endTime: "10:00",
    hasConflict: false,
  });

  await storage.createClass({
    courseId: circuitTheory.id,
    teacherId: drElectrical.id,
    studentGroupId: ee3a.id,
    day: "Monday",
    startTime: "14:00",
    endTime: "15:00",
    hasConflict: false,
  });

  await storage.createClass({
    courseId: powerSystems.id,
    teacherId: drElectrical.id,
    studentGroupId: ee3a.id,
    day: "Friday",
    startTime: "11:00",
    endTime: "12:00",
    hasConflict: false,
  });

  await storage.createClass({
    courseId: digitalElectronics.id,
    teacherId: profElectronics.id,
    studentGroupId: electronics4a.id,
    day: "Tuesday",
    startTime: "14:00",
    endTime: "15:00",
    hasConflict: false,
  });

  await storage.createClass({
    courseId: microcontrollers.id,
    teacherId: profElectronics.id,
    studentGroupId: electronics4a.id,
    day: "Thursday",
    startTime: "11:00",
    endTime: "12:00",
    hasConflict: false,
  });

  await storage.createClass({
    courseId: chemicalProcessing.id,
    teacherId: drChemical.id,
    studentGroupId: che2a.id,
    day: "Monday",
    startTime: "15:00",
    endTime: "16:00",
    hasConflict: false,
  });

  await storage.createClass({
    courseId: processControl.id,
    teacherId: drChemical.id,
    studentGroupId: che2a.id,
    day: "Wednesday",
    startTime: "10:00",
    endTime: "11:00",
    hasConflict: false,
  });

  await storage.createClass({
    courseId: aerodynamics.id,
    teacherId: profAerospace.id,
    studentGroupId: ae3b.id,
    day: "Tuesday",
    startTime: "11:00",
    endTime: "12:00",
    hasConflict: false,
  });

  await storage.createClass({
    courseId: flightMechanics.id,
    teacherId: profAerospace.id,
    studentGroupId: ae3b.id,
    day: "Thursday",
    startTime: "15:00",
    endTime: "16:00",
    hasConflict: false,
  });

  console.log("Database seeded successfully!");
}
