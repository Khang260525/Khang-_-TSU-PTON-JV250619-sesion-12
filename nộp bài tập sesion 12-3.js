let songuyento = 0; 
let n = 2;
let result = "";

while (songuyento < 20) {
let sohientai = true;

for (let i = 2; i < n; i++) {
    if (n % i === 0) {
        sohientai = false;
        break;
    }
}
if (sohientai) {
    result += n + " ";
    songuyento++;
}
n++
}
alert("20 số nguyên tố đầu tiên:\n" + result);