// // // // // // // bai1
// // // // // // // let doc = Number(prompt("Nhập nhiệt độ °C"));
// // // // // // // if (!isNaN(doc)) {let doF = doc * 9 / 5 + 32;
// // // // // // //     alert(`${doc}°C = ${doF.toFixed(2)}°F`);
// // // // // // // }
// // // // // // // else {alert("Vui lòng nhập số đúng!");}

// // // // // // bài 2
// // // // // // let met = Number(prompt("Hãy nhập mét:"));

// // // // // // if (!isNaN(met)) { 
// // // // // //     let feet = met * 3.28084; 
// // // // // //     alert(`số feet là: ${feet.toFixed(2)}`); }

// // // // // // else { alert("Hãy nhập con số hợp lệ"); }

// // // // //  bài 3
// // // // // let a = Number(prompt("Nhập chiều dài cạnh a"));
// // // // // if (!isNaN(a) && a > 0) {let dt =  a * a
// // // // //     alert(`diện tích hình vuông có cạnh a = ${a} là ${dt}`);
// // // // // }
// // // // // else {alert("hãy nhập 1 con số hợp lệ");}

// // // // bài 4
// // // // let a = Number(prompt("Nhập chiều dài a"));
// // // // let b = Number(prompt("Nhập chiều rộng b"));
// // // // if (!isNaN(a) && !isNaN(b) && a > 0 && b > 0) {
// // // //     let dt = a * b 
// // // //     alert(`diện tích là: ${dt.toFixed(2)}`);
// // // // }
// // // // else {alert("vui lòng nhập con số hợp lệ");}

// // // bài 6
// // // let a = Number(prompt("Hãy nhập vào cạnh a"));
// // // let b = Number(prompt("Hãy nhập vào cạnh b"));
// // // if (!isNaN(a) && !isNaN(b) && a > 0 && b > 0 ) {
// // //     let dt = 1/2 * a * b
// // //     alert(`diện tích là ${dt.toFixed(2)} `)

// // // }
// // //     else {alert("Hãy nhập vào số chính xác");}

// // bài 7
// // let a = Number(prompt("Hãy nhập vào số a"));
// // let b = Number(prompt("Hãy nhập vào số b"));
// // if (isNaN(a) && isNan(b)) {
// //     if (a === 0)
// //     {if (b === 0){
// //         alert("Phương trình cố vô số nghiệm");
// //     }
// //     else { alert("Phương trình vô nghiệm");}
// //     }
// // }
// // else {
// //     let x = -b / a;
// //     alert(`Nghiệm của phương trình là x = ${x.toFixed(2)}`);
// // }
// // else {
// //     alert("vui lòng nhập số hợp lệ");
// // }
//  bài 8
// let tuoi = Number(prompt("hãy nhập vào tuổi"));
// if (tuoi > 0 && tuoi < 120) { alert("đây là tuổi của 1 người");}
// else {alert("đây không phải tuổi 1 người");}