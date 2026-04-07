const studentData = [];

console.log('print array')

let student = {
    student_name: 'RAM',
    student_ID: 2050000,
    student_course:'FSD_2',
    student_marks: 90
}

let student_two = {
    student_ID: 20501000,
    student_name: 'VISHNU',  student_course: 'FSD_2',
    student_marks: 100
}

studentData.push(student);
studentData.push(student_two);

console.log('Student name is ' + student.student_name + 
    '\nMarks are ' + student.student_marks);

console.log('print array and check data ='+JSON.stringify (studentData, null,2))
