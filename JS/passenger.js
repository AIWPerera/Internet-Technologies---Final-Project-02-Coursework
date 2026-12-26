
 // BUSGO - PASSENGER SEAT SELECTION

const baseUrl = "https://projectapi.gerasim.in/api/BusBooking";

let totalSeats = 32;
let ticketPrice = 450;
let selectedSeats = [];
let bookedSeats = [];
let selectedBus = null;


// LOAD SELECTED BUS DETAILS

function loadBusDetails() {

    let busData = localStorage.getItem("selectedBus");

    if (busData != null) {

        selectedBus = JSON.parse(busData);

        document.getElementById("busName").innerText =
            selectedBus.busName;

        document.getElementById("busRoute").innerText =
            "Route: " + selectedBus.fromLocationName +
            " to " + selectedBus.toLocationName;

        document.getElementById("busTime").innerText =
            "Departure: " + selectedBus.departureTime +
            " | Arrival: " + selectedBus.arrivalTime;

        document.getElementById("busPrice").innerText =
            "Price: Rs. " + selectedBus.price;

        ticketPrice = selectedBus.price;
        totalSeats = selectedBus.totalSeats;

        loadBookedSeats();

    } else {

        alert("Please select a bus first!");

        window.location.href = "../index.html";

    }

}


// LOAD BOOKED SEATS

function loadBookedSeats() {

    let url = baseUrl +
        "/getBookedSeats?shceduleId=" + selectedBus.scheduleId;

    fetch(url)

        .then(function(response) {

            if (!response.ok) {
                throw new Error("Unable to load booked seats");
            }

            return response.json();

        })

        .then(function(data) {

            bookedSeats = data;

            loadSeats();

        })

        .catch(function(error) {

            console.log("Booked seats error:", error);

            loadSeats();

        });

}


// CREATE BUS LAYOUT

function loadSeats() {

    let seatLayout = document.getElementById("seatLayout");

    seatLayout.innerHTML = "";


    // MAIN BUS BODY

    let busBody = document.createElement("div");

    busBody.style.width = "380px";
    busBody.style.maxWidth = "100%";
    busBody.style.margin = "auto";
    busBody.style.padding = "15px";
    busBody.style.boxSizing = "border-box";

    busBody.style.background =
        "linear-gradient(135deg, #DCEAF5, #AFC9DE)";

    busBody.style.border = "7px solid #142F4C";
    busBody.style.borderRadius = "65px 65px 30px 30px";

    busBody.style.boxShadow =
        "0 8px 20px rgba(20, 47, 76, 0.22)";


    // FRONT SECTION

    let frontSection = document.createElement("div");

    frontSection.style.display = "flex";
    frontSection.style.alignItems = "center";
    frontSection.style.justifyContent = "space-between";
    frontSection.style.gap = "8px";
    frontSection.style.height = "105px";
    frontSection.style.marginBottom = "18px";


    // ENTRY DOOR - LEFT SIDE

    let doorArea = document.createElement("div");

    doorArea.style.width = "43%";
    doorArea.style.height = "88px";

    doorArea.style.background =
        "linear-gradient(135deg, #C8E5F4, #8EBBD7)";

    doorArea.style.border = "3px solid #547B99";
    doorArea.style.borderRadius = "12px";

    doorArea.style.display = "flex";
    doorArea.style.flexDirection = "column";
    doorArea.style.alignItems = "center";
    doorArea.style.justifyContent = "center";


    let doorText = document.createElement("div");

    doorText.innerText = "ENTRY DOOR";

    doorText.style.fontSize = "10px";
    doorText.style.fontWeight = "bold";
    doorText.style.color = "#173B5E";
    doorText.style.marginBottom = "5px";


    let door = document.createElement("div");

    door.innerText = "↕";

    door.style.width = "65px";
    door.style.height = "40px";

    door.style.background =
        "linear-gradient(135deg, #9ED5EC, #6FA8CA)";

    door.style.border = "3px solid #315D7B";
    door.style.borderRadius = "7px";

    door.style.display = "flex";
    door.style.alignItems = "center";
    door.style.justifyContent = "center";

    door.style.fontSize = "22px";
    door.style.color = "#173B5E";


    doorArea.appendChild(doorText);
    doorArea.appendChild(door);


    // DRIVER CABIN - RIGHT SIDE

    let driverCabin = document.createElement("div");

    driverCabin.style.width = "48%";
    driverCabin.style.height = "88px";

    driverCabin.style.background =
        "linear-gradient(135deg, #B9D6E8, #7FA9C5)";

    driverCabin.style.border = "3px solid #315D7B";
    driverCabin.style.borderRadius = "12px 35px 10px 10px";

    driverCabin.style.display = "flex";
    driverCabin.style.flexDirection = "column";
    driverCabin.style.alignItems = "center";
    driverCabin.style.justifyContent = "center";


    let driverSeat = document.createElement("div");

    driverSeat.innerText = "DRIVER";

    driverSeat.style.background =
        "linear-gradient(135deg, #173B5E, #285C80)";

    driverSeat.style.color = "white";
    driverSeat.style.padding = "10px 15px";
    driverSeat.style.borderRadius = "12px";
    driverSeat.style.fontSize = "11px";
    driverSeat.style.fontWeight = "bold";

    driverSeat.style.border = "2px solid #102B46";


    let steering = document.createElement("div");

    steering.innerText = "◉";

    steering.style.fontSize = "22px";
    steering.style.color = "#142F4C";


    driverCabin.appendChild(driverSeat);
    driverCabin.appendChild(steering);


    frontSection.appendChild(doorArea);
    frontSection.appendChild(driverCabin);

    busBody.appendChild(frontSection);


    // PASSENGER SEAT AREA

    let passengerRows = document.createElement("div");

    passengerRows.style.display = "flex";
    passengerRows.style.flexDirection = "column";
    passengerRows.style.gap = "12px";


    // 32 SEATS = 7 ROWS + 4 REAR SEATS

    let seatNumber = 1;

    let normalRows = Math.floor((totalSeats - 4) / 4);


    // NORMAL SEAT ROWS

    for (let i = 1; i <= normalRows; i++) {

        let seatRow = document.createElement("div");

        seatRow.style.display = "grid";

        seatRow.style.gridTemplateColumns =
            "10px 1fr 1fr 30px 1fr 1fr 10px";

        seatRow.style.gap = "5px";
        seatRow.style.alignItems = "center";


        // LEFT WINDOW

        let leftWindow = document.createElement("div");

        leftWindow.style.height = "48px";
        leftWindow.style.background = "#79B9D9";
        leftWindow.style.borderRadius = "5px";

        seatRow.appendChild(leftWindow);


        // LEFT SIDE SEATS

        for (let j = 1; j <= 2; j++) {

            let seat = createSeat(seatNumber);

            seatRow.appendChild(seat);

            seatNumber++;

        }


        // WALKING AISLE

        let aisle = document.createElement("div");

        aisle.style.height = "48px";
        aisle.style.background = "#C5D8E8";
        aisle.style.borderRadius = "5px";

        seatRow.appendChild(aisle);


        // RIGHT SIDE SEATS

        for (let j = 1; j <= 2; j++) {

            let seat = createSeat(seatNumber);

            seatRow.appendChild(seat);

            seatNumber++;

        }


        // RIGHT WINDOW

        let rightWindow = document.createElement("div");

        rightWindow.style.height = "48px";
        rightWindow.style.background = "#79B9D9";
        rightWindow.style.borderRadius = "5px";

        seatRow.appendChild(rightWindow);


        passengerRows.appendChild(seatRow);

    }


    busBody.appendChild(passengerRows);


    // REAR SEAT AREA

    let rearArea = document.createElement("div");

    rearArea.style.marginTop = "15px";
    rearArea.style.padding = "8px";

    rearArea.style.background =
        "linear-gradient(135deg, #AFC9DE, #8FAFC8)";

    rearArea.style.border = "2px solid #547B99";
    rearArea.style.borderRadius = "12px";


    let rearLabel = document.createElement("div");

    rearLabel.innerText = "REAR SEATS";

    rearLabel.style.textAlign = "center";
    rearLabel.style.fontSize = "10px";
    rearLabel.style.fontWeight = "bold";
    rearLabel.style.color = "#173B5E";
    rearLabel.style.marginBottom = "8px";


    let rearSeats = document.createElement("div");

    rearSeats.style.display = "grid";
    rearSeats.style.gridTemplateColumns = "repeat(4, 1fr)";
    rearSeats.style.gap = "6px";


    for (let i = 1; i <= totalSeats - normalRows * 4; i++) {

        let seat = createSeat(seatNumber);

        rearSeats.appendChild(seat);

        seatNumber++;

    }


    rearArea.appendChild(rearLabel);
    rearArea.appendChild(rearSeats);

    busBody.appendChild(rearArea);


    // REAR WINDOW

    let rearWindow = document.createElement("div");

    rearWindow.style.height = "10px";
    rearWindow.style.background = "#315D7B";
    rearWindow.style.borderRadius = "10px";
    rearWindow.style.marginTop = "12px";

    busBody.appendChild(rearWindow);


    seatLayout.appendChild(busBody);

}


// CREATE INDIVIDUAL SEAT

function createSeat(number) {

    let seat = document.createElement("button");

    seat.innerText = number;

    seat.style.width = "100%";
    seat.style.height = "45px";
    seat.style.padding = "2px";

    seat.style.fontSize = "11px";
    seat.style.fontWeight = "bold";

    seat.style.border = "2px solid #173B5E";
    seat.style.borderRadius = "9px";

    seat.style.background =
        "linear-gradient(to bottom, #AFC9DE 0%, #AFC9DE 15%, #285C80 15%, #285C80 85%, #AFC9DE 85%)";

    seat.style.color = "white";

    seat.style.boxShadow =
        "0 2px 4px rgba(20, 47, 76, 0.2)";


    // CHECK BOOKED SEATS

    let isBooked = false;

    for (let i = 0; i < bookedSeats.length; i++) {

        if (bookedSeats[i] == number) {

            isBooked = true;

        }

    }


    if (isBooked == true) {

        seat.className = "btn btn-danger";

        seat.style.background = "#C74752";
        seat.style.borderColor = "#8E2530";

        seat.disabled = true;

    } else {

        seat.addEventListener("click", function() {

            selectSeat(number, seat);

        });

    }

    return seat;

}


// SELECT AND DESELECT SEATS

function selectSeat(seatNumber, seatButton) {

    let seatExists = false;

    for (let i = 0; i < selectedSeats.length; i++) {

        if (selectedSeats[i] == seatNumber) {

            seatExists = true;

        }

    }


    if (seatExists == true) {

        let newSeats = [];

        for (let i = 0; i < selectedSeats.length; i++) {

            if (selectedSeats[i] != seatNumber) {

                newSeats.push(selectedSeats[i]);

            }

        }

        selectedSeats = newSeats;

        seatButton.className = "btn";

        seatButton.style.background =
            "linear-gradient(to bottom, #AFC9DE 0%, #AFC9DE 15%, #285C80 15%, #285C80 85%, #AFC9DE 85%)";

        seatButton.style.color = "white";
        seatButton.style.borderColor = "#173B5E";


    } else {

        selectedSeats.push(seatNumber);

        seatButton.className = "btn btn-success";

        seatButton.style.background = "#0D6EFD";
        seatButton.style.color = "white";
        seatButton.style.borderColor = "#084298";

    }

    updateBookingSummary();

}


// UPDATE BOOKING SUMMARY

function updateBookingSummary() {

    document.getElementById("selectedSeats").innerText =
        selectedSeats.length == 0 ? "None" : selectedSeats.join(", ");

    document.getElementById("totalSelected").innerText =
        selectedSeats.length;

    document.getElementById("totalPrice").innerText =
        selectedSeats.length * ticketPrice;

    document.getElementById("continueBtn").disabled =
        selectedSeats.length == 0;

}


// PAGE LOAD

loadBusDetails();
