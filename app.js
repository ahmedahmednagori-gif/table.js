
var num1 = Number(prompt("Enter English Marks"));
var num2 = Number(prompt("Enter Urdu Marks"));
var num3 = Number(prompt("Enter Islamiat Marks"));
var num4 = Number(prompt("Enter Biology Marks"));
var num5 = Number(prompt("Enter Computer Marks"));


var obtainedMarks = num1 + num2 + num3 + num4 + num5
var totalMarks = 450

var percentage = (obtainedMarks / totalMarks) * 100;
var grade;
if (percentage >= 80) {
    grade = "A+ Grade";
}
else if (percentage >= 70) {
    grade = "A Grade";
}
else if (percentage >= 60) {
    grade = "B Grade";
}
else if (percentage >= 50) {
    grade = "C Grade";
}
else {
    grade = "Fail";
}



document.write("<table border='2px'cellspacing='0' cellpadding='15' width='800px'> <tr> <th colspan='4' align='left'>Name: " +name +" </th> </tr> <tr><th rowspan='2'>S.No </th> <th rowspan='2'>Subjects</th> <th colspan='2'>Marks</th></tr> <tr><th>Obtained Marks</th><th>Total Marks</th></tr> <tr><td>1</td> <td>English</td><td>"+num1+"</td><td>100</td></tr> <tr><td>2</td> <td>Urdu</td><td>"+num2+"</td><td>100</td></tr> <tr><td>3</td> <td>Islamiyat</td><td>"+num3+"</td><td>100</td></tr> <tr><td>4</td> <td>Biology</td><td>"+num4+"</td><td>100</td></tr> <tr><td>5</td> <td>Computer</td><td>"+num5+"</td><td>100</td></tr> </table> ") 




document.write("<br><br><table align='center' cellspacing='10' style='margin-left: 150px; margin-top: -25px;'><tr><th style='font-size:22px'>Grand Total:</th><td style='border:4px solid black; padding:20px; font-size:22px'><b>" + obtainedMarks + " / " + totalMarks + "</b></td><th style='font-size:22px'>Grade:</th><td style='border:4px solid black; padding:20px; font-size:22px'><b>" + grade + "</b></td></tr></table>");


// if (percentage >= 80 && percentage <= 100) {
//     grade = "A+ Grade"
// } else if (percentage >= 70 && percentage < 80) {
//     grade = "A Grade"
// } else if (percentage >= 60 && percentage < 70) {
//     grade = "B Grade"
// } else if (percentage >= 50 && percentage < 60) {
//     grade = "C Grade"
// } else if (percentage >= 40 && percentage < 50) {
//     grade = "Fale"
// }