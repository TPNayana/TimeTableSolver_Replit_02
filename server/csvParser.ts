interface CSVRow {
  courseName?: string;
  courseCode?: string;
  teacherName?: string;
  studentGroup?: string;
  duration?: string;
  department?: string;
}

export interface ParsedTimetableData {
  teachers: Array<{ name: string; department?: string }>;
  studentGroups: Array<{ name: string; department?: string }>;
  courses: Array<{ name: string; code: string; department?: string; duration: number }>;
}

export function parseCSV(csvContent: string): ParsedTimetableData {
  const lines = csvContent.trim().split('\n');
  if (lines.length < 2) {
    throw new Error('CSV file must have at least a header row and one data row');
  }

  // Parse header
  const header = lines[0].split(',').map(h => h.trim().toLowerCase());
  
  // Find column indices
  const courseNameIdx = findColumnIndex(header, ['course name', 'coursename', 'course']);
  const courseCodeIdx = findColumnIndex(header, ['course code', 'coursecode', 'code']);
  const teacherNameIdx = findColumnIndex(header, ['teacher name', 'teachername', 'teacher']);
  const studentGroupIdx = findColumnIndex(header, ['student group', 'studentgroup', 'group']);
  const durationIdx = findColumnIndex(header, ['duration', 'hours']);
  const departmentIdx = findColumnIndex(header, ['department', 'dept']);

  if (courseNameIdx === -1 || courseCodeIdx === -1 || teacherNameIdx === -1 || studentGroupIdx === -1) {
    throw new Error('CSV must contain columns: Course Name, Course Code, Teacher Name, Student Group');
  }

  const teacherSet = new Set<string>();
  const studentGroupSet = new Set<string>();
  const courses: ParsedTimetableData['courses'] = [];

  // Parse data rows
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    const values = parseCSVLine(line);
    
    const courseName = values[courseNameIdx]?.trim();
    const courseCode = values[courseCodeIdx]?.trim();
    const teacherName = values[teacherNameIdx]?.trim();
    const studentGroup = values[studentGroupIdx]?.trim();
    const duration = durationIdx !== -1 ? parseInt(values[durationIdx]?.trim() || '1') : 1;
    const department = departmentIdx !== -1 ? values[departmentIdx]?.trim() : undefined;

    if (!courseName || !courseCode || !teacherName || !studentGroup) {
      console.warn(`Skipping row ${i + 1}: Missing required fields`);
      continue;
    }

    teacherSet.add(teacherName);
    studentGroupSet.add(studentGroup);

    // Avoid duplicate courses
    if (!courses.find(c => c.code === courseCode)) {
      courses.push({
        name: courseName,
        code: courseCode,
        department,
        duration: isNaN(duration) ? 1 : duration,
      });
    }
  }

  return {
    teachers: Array.from(teacherSet).map(name => ({ name })),
    studentGroups: Array.from(studentGroupSet).map(name => ({ name })),
    courses,
  };
}

function findColumnIndex(header: string[], possibleNames: string[]): number {
  for (const name of possibleNames) {
    const idx = header.indexOf(name);
    if (idx !== -1) return idx;
  }
  return -1;
}

function parseCSVLine(line: string): string[] {
  const values: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      values.push(current);
      current = '';
    } else {
      current += char;
    }
  }

  values.push(current);
  return values;
}
