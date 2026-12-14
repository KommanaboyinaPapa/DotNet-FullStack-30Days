// let count=0;
// let intervalId=setInterval(()=>{
//     count++
    
//     console.log("set Interval executing");
//     console.log("count:",count);
//     if (count===5){
//         clearInterval(intervalId)
//     }
// },2000)
// function generateOTP() {
//     let otp = Math.floor(100000 + Math.random() * 900000);
//     console.log("Generated OTP:", otp);
// }

// setInterval(() => {
//     generateOTP();
// }, 2000);
let id = setTimeout(() => {
    console.log("set Timeout Function Called");
}, 3000);

setTimeout(() => {
    clearTimeout(id);
    console.log("Timer Cancelled");
}, 2000);