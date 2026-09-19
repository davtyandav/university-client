import axios from 'axios';
import notifier from '../notifications/notifier';

const BASE_URL = 'http://localhost:8087/api/v1';
const STUDENTS = '/students';
const MENTORS = '/mentors';
const GENERATED = '/generate';
const LESSON_DESCRIPTOR = '/lessonDescriptor';
const LESSON = '/lesson';
const LESSONS = '/lessons';
const USERS = '/users';
const ROLE = '/role';
const ROLES = '/roles';
const LOGIN = '/auth/login';
const REGISTER = '/auth/register';
const ME = '/users/auth/me';
const SEARCH = '/search';
const SALARIES = '/salaries';
const COURSES = '/courses';
const PAYMENTS = '/payments';
const API_PAYMENTS = BASE_URL + PAYMENTS;
const API_COURSES = BASE_URL + COURSES;
const API_FILES = BASE_URL + '/files';

const API_USERS_BY_ROLE = BASE_URL + USERS + ROLE;
const API_USERS = BASE_URL + USERS;
const API_STUDENTS = BASE_URL + STUDENTS;
const API_MENTORS = BASE_URL + MENTORS;
const API_LESSON = BASE_URL + LESSON;
const API_LESSON_DESCRIPTOR = BASE_URL + LESSON_DESCRIPTOR;
const API_GENERATED = BASE_URL + LESSONS + GENERATED;
const API_STUDENTS_LESSON_DESCRIPTOR = API_STUDENTS + LESSON_DESCRIPTOR;
const API_ROLES = BASE_URL + ROLES;
const API_REGISTER = BASE_URL + REGISTER;
const API_LOGIN = BASE_URL + LOGIN;
const API_ME = BASE_URL + ME;
const API_STUDENTS_SEARCH = API_STUDENTS + SEARCH;
const API_SALARIES = BASE_URL + SALARIES;

const API = axios.create();

// Fired when the server rejects the session because the user is no longer active (App logs out)
export const ACCOUNT_NOT_ACTIVE_EVENT = 'auth:account-not-active';
const isAccountNotActive = (error) => error.response?.data?.details?.[0]?.code === 'ACCOUNT_NOT_ACTIVE';

API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

// --- Notifications ---
// Every request reports its result in a toast (see NotificationProvider). Per request config:
//   successMessage - translation key of the success text (changing requests only; GET stays quiet)
//   errorMessage   - translation key used instead of the server's message when the request fails
//   silentSuccess / silentError - the caller shows its own feedback
const CHANGING_METHODS = ['post', 'put', 'patch', 'delete'];

const getErrorMessage = (error) => {
    const status = error.response?.status;
    if (!error.response) return 'notify.error.network';
    if (isAccountNotActive(error)) return 'login.notActive';
    // authorization / server problems read the same whatever the endpoint is
    if (status === 401) return 'notify.error.unauthorized';
    if (status === 403) return 'notify.error.forbidden';
    if (status >= 500) return 'notify.error.server';

    // business rule errors are recognized by their code, so the text is translated
    const code = error.response.data?.details?.[0]?.code;
    if (code === 'SINGLE_COURSE_STUDENT_LIMIT') return 'notify.error.singleCourseLimit';
    if (code === 'MENTOR_SCHEDULE_CONFLICT') return 'notify.error.mentorScheduleConflict';
    if (code === 'NO_NEW_LESSONS') return 'notify.error.noNewLessons';
    if (code === 'LESSON_COMPLETED') return 'notify.error.lessonCompleted';
    if (code === 'LESSON_CANCELLED') return 'notify.error.lessonCancelled';

    const serverMessage = error.response.data?.message;
    if (error.config?.errorMessage) return error.config.errorMessage;
    if (typeof serverMessage === 'string' && serverMessage.trim()) return serverMessage;
    if (status === 404) return 'notify.error.notFound';
    if (status === 400) return 'notify.error.badRequest';
    return 'notify.error.default';
};

API.interceptors.response.use((response) => {
    const config = response.config;
    if (CHANGING_METHODS.includes(config.method) && !config.silentSuccess) {
        notifier.success(config.successMessage || 'notify.success.default');
    }
    return response;
}, (error) => {
    // 401 only: the login request answers 403 and the login page handles it itself
    if (error.response?.status === 401 && isAccountNotActive(error)) {
        window.dispatchEvent(new Event(ACCOUNT_NOT_ACTIVE_EVENT));
    }
    if (!error.config?.silentError && !axios.isCancel(error)) {
        // the detail message fills the {{detail}} placeholder of translated errors
        notifier.error(getErrorMessage(error), {detail: error.response?.data?.details?.[0]?.message});
    }
    return Promise.reject(error);
});

// --- Students ---

// GET http://localhost:8080/api/v1/students
export const getStudents = async () => {
    const response = await API.get(API_STUDENTS);
    return response.data;
};

// GET http://localhost:8080/api/v1/students/search?hasMentor=...&hasDescriptor=...
export const getFilteredStudents = async (hasMentor, hasDescriptor) => {
    const response = await API.get(API_STUDENTS_SEARCH, {
        params: {
            hasMentor: hasMentor,
            hasDescriptor: hasDescriptor
        }
    });
    return response.data;
};

// POST http://localhost:8080/api/v1/students/attach
export const assignMentorToStudents = async (requestData) => {
    const response = await API.post(API_STUDENTS + "/attach", requestData, {
        successMessage: 'notify.studentsAttached',
        errorMessage: 'attach.failed'
    });
    return response.data;
}

// GET http://localhost:8080/api/v1/students/lessonDescriptor/{lessonDescriptorId}/lesson/{lessonId}
export const getStudentsByLessonDescriptor = async (lessonDescriptorId, lessonId) => {
    const response = await API.get(`${API_STUDENTS_LESSON_DESCRIPTOR}/${lessonDescriptorId}${LESSON}/${lessonId}`);
    return response.data;
};

// GET http://localhost:8080/api/v1/students/{id}
export const getStudentById = async (id) => {
    const response = await API.get(`${API_STUDENTS}/${id}`);
    return response.data;
};

// GET http://localhost:8080/api/v1/students/user/{id}
export const getStudentByUserId = async (id) => {
    const response = await API.get(`${API_STUDENTS}/user/${id}`);
    return response.data;
};

// POST http://localhost:8080/api/v1/students
export const createStudent = async (student) => {
    const response = await API.post(API_STUDENTS, student, {successMessage: 'notify.studentCreated'});
    return response.data;
};

// PUT http://localhost:8080/api/v1/students/{id}
export const updateStudent = async (id, student) => {
    const response = await API.put(`${API_STUDENTS}/${id}`, student, {
        successMessage: 'notify.studentUpdated',
        errorMessage: 'studentEdit.failed'
    });
    return response.data;
};

// PUT http://localhost:8080/api/v1/students/{id}
export const updateStudentStatus = async (id, student) => {
    const response = await API.put(`${API_STUDENTS}/${id}`, student, {
        successMessage: 'notify.statusChanged',
        errorMessage: 'changeStatus.failed'
    });
    return response.data;
};

// DELETE http://localhost:8080/api/v1/students/{id}
export const deleteStudent = async (id) => {
    await API.delete(`${API_STUDENTS}/${id}`, {successMessage: 'notify.studentDeleted'});
};

// POST http://localhost:8080/api/v1/students/lessonDescriptor/{descriptorId}
export const assignDescriptorToStudents = async (descriptorId, studentIds) => {
    const response = await API.post(`${API_STUDENTS_LESSON_DESCRIPTOR}/${descriptorId}`, {
        studentIds: studentIds
    }, {successMessage: 'notify.studentsAttached', errorMessage: 'attach.failed'});
    return response.data;
};

// DELETE http://localhost:8080/api/v1/students/lessonDescriptor/{descriptorId}?studentIds=1&studentIds=2
export const detachDescriptorFromStudents = async (descriptorId, studentIds) => {
    await API.delete(`${API_STUDENTS_LESSON_DESCRIPTOR}/${descriptorId}`, {
        params: {studentIds},
        paramsSerializer: {indexes: null}, // studentIds=1&studentIds=2, without [] (Spring format)
        successMessage: 'notify.studentsDetached',
        errorMessage: 'detach.failed'
    });
};

// --- Mentors ---

// PUT http://localhost:8080/api/v1/mentors/{id}
export const updateMentor = async (id, mentor) => {
    const response = await API.put(`${API_MENTORS}/${id}`, mentor, {
        successMessage: 'notify.mentorUpdated',
        errorMessage: 'mentorForm.failed'
    });
    return response.data;
};

// DELETE http://localhost:8080/api/v1/mentors/{id}
export const deleteMentor = async (id) => {
    await API.delete(`${API_MENTORS}/${id}`, {successMessage: 'notify.mentorDeleted'});
};

// GET http://localhost:8080/api/v1/mentors
export const getMentors = async () => {
    const response = await API.get(API_MENTORS);
    return response.data;
};

// GET http://localhost:8080/api/v1/mentors/{id}
export const getMentorById = async (id) => {
    const response = await API.get(`${API_MENTORS}/${id}`);
    return response.data;
};

// GET http://localhost:8080/api/v1/lesson/{id}
export const getLessonById = async (id) => {
    const response = await API.get(`${API_LESSON}/${id}`);
    return response.data;
};

// POST http://localhost:8080/api/v1/mentors
export const createMentor = async (mentor) => {
    const response = await API.post(API_MENTORS, mentor, {
        successMessage: 'notify.mentorCreated',
        errorMessage: 'mentorForm.failed'
    });
    return response.data;
};

// --- Lesson Descriptor ---

// GET http://localhost:8080/api/v1/lessonDescriptor
export const getLessonDescriptors = async () => {
    const response = await API.get(API_LESSON_DESCRIPTOR);
    return response.data;
};

// POST http://localhost:8080/api/v1/lessonDescriptor
export const createLessonDescriptor = async (lessonDescriptor) => {
    const response = await API.post(API_LESSON_DESCRIPTOR, lessonDescriptor, {successMessage: 'notify.descriptorCreated'});
    return response.data;
};

// POST http://localhost:8080/api/v1/lessons/generate
export const generateMount = async (lessonDescriptor) => {
    const response = await API.post(API_GENERATED, lessonDescriptor, {successMessage: 'notify.lessonsGenerated'});
    return response.data;
};

// --- Auth & Roles ---

// GET http://localhost:8080/api/v1/roles
export const getRoles = async () => {
    const response = await API.get(API_ROLES);
    return response.data;
};

// POST http://localhost:8080/api/v1/auth/register
export const register = async (user) => {
    const response = await API.post(API_REGISTER, user, {silentSuccess: true}); // the register page shows its own success window
    return response.data;
};

// POST http://localhost:8080/api/v1/auth/login
export const login = async (user) => {
    const response = await API.post(API_LOGIN, user, {silentSuccess: true, silentError: true}); // the login page shows its own error
    return response.data;
};

// --- Users ---

// GET http://localhost:8080/api/v1/users/role/{role}
export const getUsersByRole = async (role) => {
    const response = await API.get(`${API_USERS_BY_ROLE}/${role}`);
    return response.data;
};

export const getUsers = async (page, search) => {
    const response = await API.get(API_USERS, {
        params: {
            page: page,
            search: search
        }
    });
    return response.data;
};

// PUT http://localhost:8080/api/v1/users/status/{id}
export const updateUserStatus = async (id, user) => {
    const response = await API.put(`${API_USERS}/status/${id}`, user, {
        successMessage: 'notify.statusChanged',
        errorMessage: 'changeStatus.failed'
    });
    return response.data;
};

// GET http://localhost:8080/api/v1/users/auth/me
export const getMe = async () => {
    const response = await API.get(API_ME);
    return response.data;
};

export const updateUserPassword = async (id, passwordData) => {
    const response = await API.put(`${API_USERS}/${id}/password`, passwordData, {successMessage: 'notify.passwordChanged'});
    return response.data;
};

// GET http://localhost:8087/api/v1/users/birthdays/today
// Students and mentors whose birthday is today
export const getBirthdaysToday = async () => {
    const response = await API.get(`${API_USERS}/birthdays/today`);
    return response.data;
};

// PUT http://localhost:8087/api/v1/users/{id}/photo/{fileId}
// Links an already uploaded image (see uploadFile) to the user as profile photo
export const setUserPhoto = async (id, fileId) => {
    const response = await API.put(`${API_USERS}/${id}/photo/${fileId}`, null, {successMessage: 'notify.photoUpdated'});
    return response.data;
};

// --- Files ---

// POST http://localhost:8087/api/v1/files/upload (multipart, field "file")
export const uploadFile = async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    const response = await API.post(`${API_FILES}/upload`, formData, {silentSuccess: true}); // setUserPhoto reports the result
    return response.data;
};

// GET http://localhost:8087/api/v1/files/{fileId} -> file blob
export const getFileBlob = async (fileId) => {
    const response = await API.get(`${API_FILES}/${fileId}`, {responseType: "blob"});
    return response.data;
};

// --- Salaries & Financial Reports ---

// GET http://localhost:8080/api/v1/salaries/calculate?mentorId=...&start=...&end=...&currency=AMD
export const calculateSalary = async ({mentorId, start, end, currency}) => {
    const response = await API.get(`${API_SALARIES}/calculate`, {
        params: {mentorId, start, end, currency},
        errorMessage: 'salaryModal.calcError'
    });
    return response.data;
};

// POST http://localhost:8080/api/v1/salaries/report?mentorId=...&start=...&end=...&currency=AMD
export const saveSalaryReportApi = async ({mentorId, start, end, currency}) => {
    const response = await API.post(`${API_SALARIES}/report`, null, {
        params: {mentorId, start, end, currency},
        successMessage: 'salaryModal.saved',
        errorMessage: 'salaryModal.saveFailed'
    });
    return response.data;
};

// GET http://localhost:8080/api/v1/salaries/mentor/{mentorId}/reports
export const getMentorReportsApi = async (mentorId) => {
    const response = await API.get(`${API_SALARIES}/mentor/${mentorId}/reports`);
    return response.data;
};

// DELETE http://localhost:8080/api/v1/salaries/reports/{id}
export const deleteSalaryReportApi = async (reportId) => {
    const response = await API.delete(`${API_SALARIES}/reports/${reportId}`, {
        successMessage: 'reports.deleted',
        errorMessage: 'reports.deleteFailed'
    });
    return response.data;
};

export const downloadSalaryReportFile = async (reportId) => {
    try {
        const response = await API.get(`${BASE_URL}/salaries/reports/${reportId}/download`, {
            responseType: 'arraybuffer',
            errorMessage: 'reports.pdfError'
        });

        const blob = new Blob([response.data], {type: 'application/pdf'});

        const downloadUrl = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = `Salary_Report_${reportId}.pdf`;

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        window.URL.revokeObjectURL(downloadUrl);
    } catch (error) {
        console.error("Critical download error in API layer:", error);
        throw error;
    }
};

// POST http://localhost:8080/api/v1/courses
export const createCourse = async (courseData) => {
    const response = await API.post(API_COURSES, courseData, {successMessage: 'notify.courseCreated'});
    return response.data;
};

// GET http://localhost:8080/api/v1/courses
export const getCourses = async () => {
    const response = await API.get(API_COURSES);
    return response.data;
};

// GET http://localhost:8087/api/v1/students/user/{userId}/lesson-progress (counted and upcoming lessons of each course)
export const getLessonProgress = async (userId) => {
    const response = await API.get(`${API_STUDENTS}/user/${userId}/lesson-progress`);
    return response.data;
};

// GET http://localhost:8087/api/v1/tuition (who has to pay and when: all courses for ADMIN, own courses for MENTOR)
export const getCourseTuition = async () => {
    const response = await API.get(`${BASE_URL}/tuition`);
    return response.data;
};

// --- Payments ---

// POST http://localhost:8083/api/v1/payments/tuition
export const initiateTuitionPayment = async (paymentData) => {
    const response = await API.post(`${API_PAYMENTS}/tuition`, paymentData, {successMessage: 'notify.paymentInitiated'});
    return response.data;
};

// GET http://localhost:8087/api/v1/payments?month=2026-11&page=0&size=10&sort=createdAt,desc (ADMIN: payments of the month)
export const getAllPayments = async (month, page = 0, size = 10, sort = 'createdAt,desc') => {
    const response = await API.get(API_PAYMENTS, {
        params: {month, page, size, sort}
    });
    return response.data;
};

// GET http://localhost:8087/api/v1/payments/years (ADMIN: years that have payments)
export const getPaymentYears = async () => {
    const response = await API.get(`${API_PAYMENTS}/years`);
    return response.data;
};

// GET http://localhost:8083/api/v1/payments/user/{userId}?page=0&size=10
export const getUserPaymentHistory = async (userId, page = 0, size = 10) => {
    const response = await API.get(`${API_PAYMENTS}/user/${userId}`, {
        params: {page, size}
    });
    return response.data;
};

// GET http://localhost:8087/api/v1/payments/user/{userId}/stages (paid course stages)
export const getPaidStages = async (userId) => {
    const response = await API.get(`${API_PAYMENTS}/user/${userId}/stages`);
    return response.data;
};

// GET http://localhost:8083/api/v1/payments/{paymentId}
export const getPaymentById = async (paymentId) => {
    const response = await API.get(`${API_PAYMENTS}/${paymentId}`);
    return response.data;
};

// POST http://localhost:8082/api/v1/submissions/assignment/lesson/{lessonId}
export const createAssignment = async (lessonId, assignmentData) => {
    const response = await API.post(`${BASE_URL}/submissions/assignment/lesson/${lessonId}`, assignmentData, {
        withCredentials: true,
        successMessage: 'notify.taskAdded'
    });
    return response.data;
};

// DELETE http://localhost:8082/api/v1/submissions/assignment/{assignmentId}
export const deleteAssignment = async (assignmentId) => {
    await API.delete(`${BASE_URL}/submissions/assignment/${assignmentId}`, {
        withCredentials: true,
        successMessage: 'notify.taskDeleted'
    });
};

// PUT http://localhost:8082/api/v1/submissions/{submissionId}/grade
export const gradeSubmission = async (submissionId, gradeData) => {
    const response = await API.put(`${BASE_URL}/submissions/${submissionId}/grade`, gradeData, {
        withCredentials: true,
        successMessage: 'notify.gradeSaved'
    });
    return response.data;
};

// PUT http://localhost:8082/api/v1/submissions/assignment/{assignmentId}/student/{studentId}/grade
// Mentor grades a student who has not submitted anything (creates the record on the server)
export const gradeStudentWithoutSubmission = async (assignmentId, studentId, gradeData) => {
    const response = await API.put(`${BASE_URL}/submissions/assignment/${assignmentId}/student/${studentId}/grade`, gradeData, {
        withCredentials: true,
        successMessage: 'notify.gradeSaved'
    });
    return response.data;
};

// POST http://localhost:8087/api/v1/submissions
// Body matches backend AssignmentSubmissionRequest: {assignmentId, studentId, studentComment, fileId}
export const submitAssignment = async ({assignmentId, studentId, studentComment, fileId = null}) => {
    const response = await API.post(`${BASE_URL}/submissions`, {
        assignmentId,
        studentId: Number(studentId),
        studentComment,
        fileId
    }, {withCredentials: true, successMessage: 'notify.solutionSent'});
    return response.data;
};

// GET http://localhost:8087/api/v1/submissions/student/{studentId}
export const getSubmissionsByStudent = async (studentId) => {
    const response = await API.get(`${BASE_URL}/submissions/student/${studentId}`, {withCredentials: true});
    return response.data;
};

// PUT http://localhost:8087/api/v1/lessons/{lessonId}/complete
export const completeLesson = async (lessonId, lessonData) => {
    const response = await API.put(`${BASE_URL}/lessons/${lessonId}/complete`, lessonData, {
        withCredentials: true,
        silentSuccess: true // the message depends on the answer
    });
    // an individual lesson without the student is saved but does not count as completed
    notifier.success(response.data?.completed === false ? 'notify.lessonNotCounted' : 'notify.lessonCompleted');
    return response.data;
};

// PUT http://localhost:8087/api/v1/lessons/{lessonId}/cancel
export const cancelLesson = async (lessonId) => {
    const response = await API.put(`${BASE_URL}/lessons/${lessonId}/cancel`, null, {
        successMessage: 'notify.lessonCancelled'
    });
    return response.data;
};

// PUT http://localhost:8087/api/v1/lessons/{lessonId}/restore
export const restoreLesson = async (lessonId) => {
    const response = await API.put(`${BASE_URL}/lessons/${lessonId}/restore`, null, {
        successMessage: 'notify.lessonRestored'
    });
    return response.data;
};

// GET http://localhost:8082/api/v1/submissions/assignment/{assignmentId}
export const getSubmissionsByAssignment = async (assignmentId) => {
    const response = await API.get(`${BASE_URL}/submissions/assignment/${assignmentId}`, {withCredentials: true});
    return response.data;
};
