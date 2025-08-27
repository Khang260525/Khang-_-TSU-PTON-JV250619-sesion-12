// // // // bài 1
// // // // let soA = Number(prompt("Hãy nhập vào số a!"));
// // // // let soB = Number(prompt("Hãy nhập vào số b!"));
// // // // if (soA % soB === 0) {alert(`${soA} chia hết cho ${soB}`);}
// // // // else { alert( `${soA} Không chia hết cho ${soB}`)};

// // // // bài2
// // // // let tuoi = Number(prompt("Hãy nhập vào số tuổi của bạn !"));
// // // // if (tuoi >= 15) {alert(`${tuoi} là số tuổi mà bạn đã đủ vào lớp 10`);}
// // // // else  {alert(`${tuoi} là sô tuổi chưa đủ điều kiện vào lớp 10`);}

// // // bài 3
// // // let socankiemTra = Number(prompt("Hãy nhập vào số cần kiểm tra !"));
// // // if (socankiemTra > 0) {alert(`${socankiemTra} là số lớn hơn `);}
// // // else if ( socankiemTra < 0) {alert(`${socankiemTra} số này nhỏ hơn  0`);}
// // // else {alert("số này bằng 0");}

// // bài 4
// // let n = Number(prompt("Hãy nhập số n1"));
// // let n2 = Number(prompt("Hãy nhập số n2"));
// // let n3 = Number(prompt("Hãy nhập số n3"));

// // let max = n;
// // if (n2 > max) { max = n2;}
// // if (n3 > max ) {max = n3;}
// // alert("số lớn nhất là: " + max);

// bài 5
// let kiemTra = Number(prompt("Nhập điểm kiểm tra"));
// let diemGiuaki = Number(prompt("hãy nhập vào điểm thi giữa kì của bạn!"));
// let diemCuoiki = Number(prompt("Hãy nhập vào điểm cuối kì của bạn !"));
// let diemTrungbinh = (kiemTra + diemGiuaki * 2 + diemCuoiki * 3) / 6;
// let xp;
// if (diemTrungbinh >= 9) {xp= "giỏi";}
// else if (diemTrungbinh >= 7) {xp = "khá";}
// else if (diemTrungbinh >= 6.5) {xp = "Trung bình";}
// else {xp = "yếu";}
// alert(`Điểm trung bình của bạn là: ${diemTrungbinh.toFixed(2)}\n Xếp loại: ${xp}`);