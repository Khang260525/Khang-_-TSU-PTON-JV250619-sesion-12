// // // // // bài 1
// // // // // for (let i = 1; i <= 100; i++) {
// // // // //     console.log(i);
// // // // //     if (i === 99){
// // // // //     alert("đã hoàn thành");
// // // // // }
// // // // // }

// // // // // let i = 1;
// // // // // while (i <= 100) {
// // // // //     console.log(i);
// // // // //     if (i === 99) {
// // // // //         alert("đã hoàn thành");
// // // // //     }
// // // // //     i++;
// // // // //  }

// // // // bài 2
// // // // let nhietdo = +prompt("hãy nhập nhiệt độ của bạn");

// // // // while (isNaN(nhietdo) || nhietdo > 100 || nhietdo < 20) {
// // // // if ( isNaN(nhietdo)) {
// // // //     nhietdo = +prompt("vui lòng nhập số hợp lệ");
// // // // }
// // // // else if (nhietdo > 100) {
// // // //     nhietdo = +prompt("nhiệt độ quá cao vui lòng nhập lại");
// // // // }
// // // // else if (nhietdo < 20 ) {
// // // //     nhietdo = +prompt("nhiệt độ quá thấp vui lòng tăng nhiệt độ");
// // // // }
// // // // }
// // // // alert(`Nhiệt độ hiện tại là ${nhietdo} và nằm trong khỏang bình thường`);


// // // bài 3

// // // let fibonacci = [0 , 1];

// // // for (let i = 2; i < 20; i++) {
// // //     fibonacci[i] = fibonacci[i-1] + fibonacci[i - 2];
// // // }
// // // cosole.log(fibonacci);

// // bài 4

// // let a = 0;
// // let b = 1;
// // let f;

// // while(true) {
// // f = a + b;
// // if (f % 5 === 0) {
// //     console.log("số fibonacci đầu tiên chia hết cho 5 là", f);
// //     break;
// // }
// // a = b;
// // b = f;
// // }

// bài 5

// let f = [ 0 , 1 ];
// let sum = 1;

// for (let i = 2; i < 20; i++) {
//     f[i] = f[ i - 1 ] + f [ i - 2];
//     sum += f[i]; 
// }
// console.log("20 số đầu tiên là:", f);
// console.log("tổng 20 số đầu tiên là", sum);