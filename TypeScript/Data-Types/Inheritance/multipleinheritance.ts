
interface PaymentModel {
    paymentProcess(): void;
}

interface StatusModel {
    postStatus(): void;
}

interface VoicecallModel {
    calling(): void;
    receiving(): void;
}

interface LocationshareMethod {
    liveLocationshare(x: number, y: number): number;
    currentLocationShare(x: number, y: number): number;
}

class StartApplication implements
    PaymentModel,
    StatusModel,
    VoicecallModel,
    LocationshareMethod {

    paymentProcess(): void {
        console.log("Payment Process");
    }

    postStatus(): void {
        console.log("Status posted");
    }

    calling(): void {
        console.log("Voice calling...");
    }

    receiving(): void {
        console.log("Receiving call...");
    }

    liveLocationshare(x: number, y: number): number {
        console.log("Live Location Sharing");
        return x + y;
    }

    currentLocationShare(x: number, y: number): number {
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
app.receiving()
console.log(app.liveLocationshare(10, 20));
console.log(app.currentLocationShare(30, 40));
