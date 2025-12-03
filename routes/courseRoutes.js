const { Router } = require('express');
const courseController = require('../controllers/courseController');
const courseRouter = Router();
const checkUser= require('../middleware/authMiddleware').checkUser;
courseRouter.get('/course/add_course.html',checkUser, courseController.addCourse);
courseRouter.get('/course/enrolled_courses.html',checkUser, courseController.getEnrolledCourses);
courseRouter.get("/course/subscription/:id",checkUser,courseController.getSubscribtionDetail);
courseRouter.get('/course/courses_home.html',checkUser,courseController.getAllCourses);

courseRouter.get('/course/meetings/:id',checkUser,courseController.getMeetingLinksPage);

courseRouter.post('/course/save_meetings/:id',checkUser,courseController.saveMeetingLinks);
courseRouter.get('/course/confirm_payment/:id',checkUser,courseController.paymentPage);

courseRouter.post("/course/confirm_payment/:id",checkUser, courseController.confirmPayment);

courseRouter.get('/course/courses_details/:id',checkUser,courseController.getSingleCourse);
courseRouter.get("/course/orders.html",checkUser,courseController.getOrders);
courseRouter.get("/course/schedule/:id",checkUser,courseController.getScheduleScreen);
courseRouter.post("/course/save_schedule",checkUser,courseController.saveTimeSchedule);
courseRouter.post("/course/schedule_wizard/:id",checkUser,courseController.getSingleCourseForSchudule); // بدون .ejs
courseRouter.post("/course/enroll_later",checkUser,courseController.sendSubscriptionData, courseController.getOrders);
courseRouter.post('/course/add_course',checkUser, courseController.createCourse);
courseRouter.post("/course/enroll/:id",checkUser, courseController.enrolledCourse);
courseRouter.post("/course/unenroll/:id",checkUser, courseController.unEnrolledCourse);

module.exports = courseRouter;