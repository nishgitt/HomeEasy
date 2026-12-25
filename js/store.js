/* ==========================================================================
   EduPulse - State Management & LocalStorage Data Store
   ========================================================================== */

const STORAGE_KEY = 'edupulse_students_ref_v3';
const TEACHERS_KEY = 'edupulse_teachers_v1';

// Seed initial student records with Reg Num format: 26(year)month-number/alphabet (e.g. 2608-01A)
const INITIAL_STUDENTS = [
  { id: 'STU-001', name: 'Tommy Smith', regNum: '2608-01A', grade: 7, gender: 'Male', age: 12, ownerName: 'Oliver Thompson', ownerJob: 'Childcare', attendance: 95, photo: 'https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?auto=format&fit=crop&q=80&w=200', email: 'tommy.smith@school.edu', gpa: 3.8 },
  { id: 'STU-002', name: 'Lucy Brown', regNum: '2608-02B', grade: 12, gender: 'Female', age: 17, ownerName: 'Emily Thompson', ownerJob: 'Bus Monitor', attendance: 98, photo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200', email: 'lucy.brown@school.edu', gpa: 3.9 },
  { id: 'STU-003', name: 'Jake White', regNum: '2608-03C', grade: 3, gender: 'Male', age: 8, ownerName: 'James Smith', ownerJob: 'Program Coordinator', attendance: 65, photo: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200', email: 'jake.white@school.edu', gpa: 2.3 },
  { id: 'STU-004', name: 'Ella Green', regNum: '2608-04D', grade: 10, gender: 'Female', age: 15, ownerName: 'Charlotte Smith', ownerJob: 'Play Leader', attendance: 92, photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200', email: 'ella.green@school.edu', gpa: 3.6 },
  { id: 'STU-005', name: 'Max Jones', regNum: '2608-05E', grade: 5, gender: 'Male', age: 10, ownerName: 'Henry Johnson', ownerJob: 'Tutor', attendance: 88, photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200', email: 'max.jones@school.edu', gpa: 3.4 },
  { id: 'STU-006', name: 'Zoe Taylor', regNum: '2608-06F', grade: 9, gender: 'Female', age: 14, ownerName: 'Amelia Johnson', ownerJob: 'Support Worker', attendance: 94, photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200', email: 'zoe.taylor@school.edu', gpa: 3.7 },
  { id: 'STU-007', name: 'Leo Clark', regNum: '2608-07G', grade: 1, gender: 'Male', age: 5, ownerName: 'George Brown', ownerJob: 'Activities Organizer', attendance: 100, photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200', email: 'leo.clark@school.edu', gpa: 4.0 },
  { id: 'STU-008', name: 'Mia Adams', regNum: '2608-08H', grade: 8, gender: 'Female', age: 13, ownerName: 'Isabella Brown', ownerJob: 'Workshop Facilitator', attendance: 62, photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200', email: 'mia.adams@school.edu', gpa: 2.1 }
];

const INITIAL_TEACHERS = [
  { id: 'TCH-101', name: 'Dr. Robert Miller', subject: 'Mathematics & Calculus', department: 'STEM', status: 'Active', email: 'r.miller@school.edu', phone: '+1 (555) 123-4567', photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200' },
  { id: 'TCH-102', name: 'Prof. Clara Oswald', subject: 'English Literature', department: 'Humanities', status: 'Active', email: 'c.oswald@school.edu', phone: '+1 (555) 234-5678', photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200' },
  { id: 'TCH-103', name: 'David Beckham', subject: 'Physical Education', department: 'Sports', status: 'Active', email: 'd.beckham@school.edu', phone: '+1 (555) 345-6789', photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200' }
];

const RECENT_ACTIVITIES = [
  { icon: 'fa-user-plus', title: 'New Student Enrolled', desc: 'Tommy Smith (2608-01A) joined Grade 7', time: '10 mins ago', color: '#10b981' },
  { icon: 'fa-triangle-exclamation', title: 'At-Risk Alert Triggered', desc: 'Mia Adams (2608-08H) attendance fell below 65%', time: '42 mins ago', color: '#ef4444' },
  { icon: 'fa-file-invoice', title: 'Report Card Generated', desc: 'Grade 12 transcripts published', time: '2 hours ago', color: '#6366f1' },
  { icon: 'fa-user-shield', title: 'Admin System Backup', desc: 'Database auto-backup completed', time: '5 hours ago', color: '#8b5cf6' }
];

class StudentStore {
  constructor() {
    this.students = this.loadStudents();
    this.teachers = this.loadTeachers();
  }

  loadStudents() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      this.saveStudents(INITIAL_STUDENTS);
      return INITIAL_STUDENTS;
    }
    try { return JSON.parse(raw); } catch (err) { return INITIAL_STUDENTS; }
  }

  saveStudents(data) {
    this.students = data;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  loadTeachers() {
    const raw = localStorage.getItem(TEACHERS_KEY);
    if (!raw) {
      localStorage.setItem(TEACHERS_KEY, JSON.stringify(INITIAL_TEACHERS));
      return INITIAL_TEACHERS;
    }
    try { return JSON.parse(raw); } catch (e) { return INITIAL_TEACHERS; }
  }

  getStudents() { return this.students; }
  getTeachers() { return this.teachers; }
  getActivities() { return RECENT_ACTIVITIES; }

  getStudentById(id) {
    return this.students.find(s => s.id === id);
  }

  addStudent(studentData) {
    const nextIndex = this.students.length + 1;
    const padNum = nextIndex < 10 ? `0${nextIndex}` : `${nextIndex}`;
    const randomChar = String.fromCharCode(65 + Math.floor(Math.random() * 26));
    const generatedRegNum = `2608-${padNum}${randomChar}`;

    const newStudent = {
      id: `STU-${Math.floor(100 + Math.random() * 900)}`,
      name: studentData.name,
      regNum: studentData.regNum || generatedRegNum,
      grade: parseInt(studentData.grade) || 5,
      gender: studentData.gender || 'Male',
      age: parseInt(studentData.age) || 10,
      ownerName: studentData.ownerName || 'N/A',
      ownerJob: studentData.ownerJob || 'N/A',
      attendance: parseInt(studentData.attendance) || 90,
      photo: studentData.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(studentData.name)}&background=1e3a2b&color=fff`,
      email: studentData.email || `${studentData.name.toLowerCase().replace(/\s+/g, '.')}@school.edu`,
      gpa: parseFloat(studentData.gpa) || 3.5
    };
    this.students.unshift(newStudent);
    this.saveStudents(this.students);
    return newStudent;
  }

  updateStudent(id, updatedFields) {
    const index = this.students.findIndex(s => s.id === id);
    if (index !== -1) {
      this.students[index] = {
        ...this.students[index],
        ...updatedFields,
        grade: parseInt(updatedFields.grade ?? this.students[index].grade),
        age: parseInt(updatedFields.age ?? this.students[index].age),
        attendance: parseInt(updatedFields.attendance ?? this.students[index].attendance)
      };
      this.saveStudents(this.students);
      return this.students[index];
    }
    return null;
  }

  deleteStudent(id) {
    this.students = this.students.filter(s => s.id !== id);
    this.saveStudents(this.students);
  }
}

const store = new StudentStore();
