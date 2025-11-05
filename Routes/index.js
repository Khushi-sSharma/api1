const express=require('express')
const router=express.Router();
const st=require('../controller/Student')
const th=require('../controller/Teacher')
const cr=require('../controller/Course')
const usr=require('../controller/register')
const lg=require('../controller/Signin')
const user=require('../controller/User')


router.get('/getstudent',st.getStudent)
router.post('/insertstudent',st.insertStudent)
router.put('/updatestudent/:id',st.updateStudent)
router.delete('/deletestudent/:id',st.deleteStudent)

router.get('/getteacher',th.getTeacher)
router.post('/insertteacher',th.insertTeacher)
router.put('/updateteacher/:name',th.updateTeacher)
router.delete('/deleteteacher/:name',th.deleteTeacher)


router.get('/getcourse',cr.getCourse)
router.post('/insertcourse',cr.insertCourse)
router.put('/updatecourse/:id',cr.updateCourse)
router.delete('/deletecourse/:id',cr.deleteCourse)

router.post('/insertuser',usr.insertUser)
router.post('/login',lg.login)

router.get('/getUser',user.getuser)
router.post('/postUser',user.postuser)
router.put('/updateUser/:name',user.updateuser)
router.delete('/deleteUser/:name',user.deleteuser)

module.exports=router;