const AppError = require("../utility/app_error");
const asyncWrapper = require("../middleware/async_wrapper");
const { validationResult } = require("express-validator");
const course = require("../models/course_model");
const userModel = require("../models/User");
const subscription = require("../models/subscription_model");
// GET - Show All Courses
const getAllCourses = async (req, res) => {
      const enrolledCourseIds = req.user.enrolledCourses || [];

 const courses = await course.find({
      _id: { $nin: enrolledCourseIds } // excludes enrolled courses
    });  console.log(courses);
  res.render("course/courses_home", { courses: courses });
};
const getScheduleScreen = async (req, res) => {
   const orderId = req.params.id;
  const order = await subscription.findById(orderId);
 const sessionsCount = order.sessionsPerWeek; // عدد الحصص المختارة

  res.render("course/time_schedule", { order , sessionsCount});
};






const getSubscribtionDetail = async (req, res) => {
 console.log('getSubscribtionDetail',req.params.id);
  try {
const subscription1 = await subscription
    .findById(req.params.id)
    .populate('courseId')
    .populate('userId');

console.log('subscription',subscription1)
  res.render("course/subscription_details", { subscription:subscription1 });
   
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
const saveTimeSchedule = async (req, res) => {
const { orderId, schedule } = req.body;

    // 1. الحصول على الاشتراك من قاعدة البيانات
    const order = await subscription.findById(orderId);

    if (!order) {
      return res.status(404).json({ message: "Subscription not found" });
    }

    // 2. التحقق من أن عدد المواعيد يساوي عدد الحصص
    if (schedule.length !== order.sessionsPerWeek) {
      return res.status(400).json({
        message: `يجب تسجيل ${order.sessionsPerWeek} مواعيد بالضبط`
      });
    }

    // 3. تخزين المواعيد في الاشتراك
    order.schedule = schedule;

    // 4. حفظ التعديلات
    await order.save();


  res.redirect("/course/courses_home.html");
};



const getOrders = async (req, res) => {
   const userId = req.user.id;
  console.log("userid ",userId);
  try {
   const orders = await subscription
      .find({userId})
      .populate("courseId") // لو عايز تجيب بيانات الكورس
      .sort({ createdAt: -1 });

    res.render("course/orders", { orders });
   
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getEnrolledCourses = async (req, res) => {
  try {
    // Make sure user is authenticated
    const userId = req.user._id;

    // Populate enrolled courses
    const user1 = await userModel.findById(userId).populate('enrolledCourses');

    if (!user1) {
      return res.status(404).json({ message: 'User not found' });
    }
  res.render("course/enrolled_courses", { courses: user1.enrolledCourses});

   
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// POST - Enroll Course
const enrolledCourse = async (req, res) => {
  const userId = req.user.id;
  console.log("userid ",userId);

 console.log("req.courseId ",req.params.id);

  const courseId = req.params.id;
  await userModel.findByIdAndUpdate(userId, {
   $addToSet: { enrolledCourses: courseId }
  });

  res.redirect("/course/enrolled_courses.html");
};
const unEnrolledCourse = async (req, res) => {
  const userId = req.user.id;
  console.log("userid ",userId);

 console.log("req.courseId ",req.params.id);

  const courseId = req.params.id;
  await userModel.findByIdAndUpdate( userId,
      { $pull: { enrolledCourses: courseId } },
      { new: true });

  res.redirect("/course/courses_home.html");
};


// GET - Show Add Course Form
const addCourse = asyncWrapper(async (req, res) => {
  res.render("course/add_course", { errors: {}, formData: {} });
});

// POST - Add New Course
const createCourse =async (req, res) => {
    console.log("",req.body);
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    console.log(errors);
    return res.status(400).render("course/add_course.html", {
      errors: errors.mapped(),
      formData: req.body,
    });
  }

  await course.create(
      req.body);
    res.redirect("/");

};

// GET - Show Single Course
const getSingleCourse = asyncWrapper(async (req, res) => {
  const id = req.params.id;
  console.log("course id",id);
  const course1 = await course.findOne(
      { _id: id},
    ); 
  console.log("course",course);
  if (!course) {
    throw new AppError("Course not found", 404);
  }
  res.render("course/course_details", { course: course1 });
});

const getSingleCourseForSchudule = asyncWrapper(async (req, res) => {
  const id = req.params.id;
  console.log("getSingleCourseForSchudule id ",id);
  const course1 = await course.findOne(
      { _id: id},
    ); 
  console.log("course",course1);
  if (!course) {
    throw new AppError("Course not found", 404);
  }
  res.render("course/schedule_wizard", { course: course1 });
});


const sendSubscriptionData = asyncWrapper(async (req, res,next) => {
      const userId = req.user._id;
      console.log("userId",userId);
  const subscription1 = req.body;
  console.log(subscription1); // تحقق من وصول البيانات
    
  const data = req.body;

  const newSub = await subscription.create({
  userId,
  courseId: data.courseId,
  sessionsPerWeek: data.sessionsPerWeek,
  sessionDuration: data.sessionDuration,
  paymentMethod: data.paymentMethod,
  userInfo: data.userInfo,
  paymentStatus:"pending"
});

next();
 // res.json({ message: "تم تسجيل الاشتراك بنجاح", subscription: newSub });

});
// DELETE - Delete Course
const deleteCourse = asyncWrapper(async (req, res) => {
  const id = req.params.id;
  const course = await Course.findByIdAndDelete(id);
  if (!course) {
    throw new AppError("Course not found", 404);
  }
  res.redirect("/course");
});


const getMeetingLinksPage = async (req, res) => {
  const subscription1 = await subscription.findById(req.params.id)
    .populate("courseId")
    .populate("userId");

  res.render("course/meeting_links", { subscription:subscription1 });
};

const saveMeetingLinks = async (req, res) => {
  try {
    const subscription1 = await subscription.findById(req.params.id);
    console.log("subscription1", subscription1);

    const meetingLinks = req.body.meetingLinks;

    subscription1.schedule.forEach((slot, i) => {
      slot.meetingLink = meetingLinks[i];
    });

    // حفظ التعديلات
    await subscription1.save();

    // إعادة التوجيه للصفحة السابقة أو صفحة تفاصيل الاشتراك
    res.redirect('/course/orders.html'); // هذا يعادل "window.history.back()" في المتصفح

  } catch (err) {
    console.error(err);
    res.status(500).send("حدث خطأ أثناء حفظ روابط الميتنج");
  }
};

const paymentPage = async (req, res) => {
  
 const subscription1 = await subscription
    .findById(req.params.id)
    .populate('courseId')
    .populate('userId');
    console.log("subscription1", subscription1);
  if (!subscription1) {
    throw new AppError("Course not found", 404);
  }
  res.render("course/confirm_payment", { subscription: subscription1 });
};
const confirmPayment = async (req, res) => {
  try {
    const subscription1 = await subscription.findById(req.params.id);

    subscription1.paymentStatus = "paid";
    subscription1.startDate = req.body.startDate;
    subscription1.notes = req.body.notes;

    await subscription1.save();

  res.redirect('/course/orders.html'); 

  } catch (err) {
    console.log(err);
    res.status(500).send("Error confirming payment");
  }
};

module.exports = {
  getAllCourses,paymentPage,confirmPayment,
  getMeetingLinksPage,
  saveMeetingLinks,
  addCourse,
  createCourse,
  getSingleCourse,
  deleteCourse,
  getEnrolledCourses,
  enrolledCourse,
  unEnrolledCourse,
  getSingleCourseForSchudule,
  sendSubscriptionData,
  getOrders,saveTimeSchedule,getScheduleScreen,
  getSubscribtionDetail
};
