"use strict";
class StartApplication {
    paymentProcess() {
        console.log("Payment Process");
    }
    postStatus() {
        console.log("Status posted");
    }
    calling() {
        console.log("Voice calling...");
    }
    receiving() {
        console.log("Receiving call...");
    }
    liveLocationshare(x, y) {
        console.log("Live Location Sharing");
        return x + y;
    }
    currentLocationShare(x, y) {
        console.log("Current Location Sharing");
        return x + y;
    }
}
// Object creation
let app = new StartApplication();
// Method calling
app.paymentProcess();
app.postStatus();
app.calling();
app.receiving();
console.log(app.liveLocationshare(10, 20));
console.log(app.currentLocationShare(30, 40));
