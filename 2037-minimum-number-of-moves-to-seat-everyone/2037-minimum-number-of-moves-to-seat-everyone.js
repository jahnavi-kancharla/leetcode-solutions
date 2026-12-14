/**
 * @param {number[]} seats
 * @param {number[]} students
 * @return {number}
 */
var minMovesToSeat = function (seats, students) {
    let m =0
    let sseats = seats.sort((a,b)=>b-a)
    let sstudents = students.sort((a,b)=>b-a)
    sseats.forEach((s,i)=>
    m = m+Math.abs(s-sstudents[i]))

    return m
};
