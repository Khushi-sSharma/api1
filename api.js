const express=require('express');
const app=express();
const port=3000;
const cors=require('cors')
// const slist=require('./student.json');
// const tlist=require('./Teacher.json')
// const clist=require('./Courses.json')

// const fs = require('fs').promises;
// //let slist=[]
// const Student=require('./controller/Student')
// const Teacher=require('./controller/Teacher')
// const Course=require('./controller/Course')

// app.use(express.json());

// app.get('/getstudent',Student.getStudent)
// app.post('/insertstudent',Student.insertStudent)
// app.put('/updatestudent/:name',Student.updateStudent)
// app.delete('/deletestudent/:name',Student.deleteStudent)

// app.get('/getteacher',Teacher.getTeacher)
// app.post('/insertteacher',Teacher.insertTeacher)
// app.put('/updateteacher/:name',Teacher.updateTeacher)
// app.delete('/deleteteacher/:name',Teacher.deleteTeacher)


// app.get('/getcourse',Course.getCourse)
// app.post('/insertcourse',Course.insertCourse)
// app.put('/updatecourse/:id',Course.updateCourse)
// app.delete('/deletecourse/:id',Course.deleteCourse)

app.use(cors());
const indexRouter=require('./Routes/index')
app.use(express.json())
app.use('/',indexRouter);

app.listen(port,()=>
{
    console.log(`server is running on http://localhost:${port}`)
})