
const baseUrl = "https://projectapi.gerasim.in/api/BusBooking";


// LOCATIONS

let sriLankanLocations = [
    "Colombo Fort",
    "Kandy",
    "Galle",
    "Matara",
    "Negombo",
    "Anuradhapura",
    "Badulla",
    "Jaffna"
];


// STORE BUS SEARCH RESULTS
let busSearchData = [];

// LOAD BUS LOCATIONS

function loadBusLocations() {

    let fromDropdown = document.getElementById("fromLocation");
    let toDropdown = document.getElementById("toLocation");

    fetch(baseUrl + "/GetBusLocations")

        .then(function(response) {

            if (!response.ok) {
                throw new Error("Unable to load locations");
            }

            return response.json();

        })

        .then(function(data) {

            let addedLocations = [];

            fromDropdown.innerHTML = '<option value="">Select Location</option>';
            toDropdown.innerHTML = '<option value="">Select Location</option>';

            for (let i = 0; i < data.length; i++) {

                let location = data[i];
                let locationName = location.locationName.trim();
                let isSriLankanLocation = false;

                for (let j = 0; j < sriLankanLocations.length; j++) {

                    if (locationName == sriLankanLocations[j]) {
                        isSriLankanLocation = true;
                    }
                }

                let locationExists = false;

                for (let k = 0; k < addedLocations.length; k++) {

                    if (addedLocations[k] == locationName) {
                        locationExists = true;
                    }
                }

                if (isSriLankanLocation == true && locationExists == false) {

                    addedLocations.push(locationName);

                    let option1 = document.createElement("option");

                    option1.value = location.locationId;
                    option1.text = locationName;

                    fromDropdown.appendChild(option1);


                    let option2 = document.createElement("option");

                    option2.value = location.locationId;
                    option2.text = locationName;

                    toDropdown.appendChild(option2);

                }

            }
            console.log("Locations loaded:", addedLocations);

        })

        .catch(function(error) {
            console.log("Error loading locations:", error);

        });

}



// REMOVE DUPLICATE BUSES

function removeDuplicateBuses(data) {

    let uniqueBuses = [];

    for (let i = 0; i < data.length; i++) {

        let bus = data[i];
        let duplicate = false;

        for (let j = 0; j < uniqueBuses.length; j++) {

            let oldBus = uniqueBuses[j];

            if (
                String(bus.busVehicleNo).trim().toLowerCase() == String(oldBus.busVehicleNo).trim().toLowerCase()
                &&
                String(bus.fromLocationName).trim().toLowerCase() == String(oldBus.fromLocationName).trim().toLowerCase()
                &&
                String(bus.toLocationName).trim().toLowerCase() == String(oldBus.toLocationName).trim().toLowerCase()
                &&
                String(bus.departureTime).trim() == String(oldBus.departureTime).trim()
                &&
                String(bus.arrivalTime).trim() == String(oldBus.arrivalTime).trim()
            ) {
                duplicate = true;
                break;
            }
        }

        if (duplicate == false) {
            uniqueBuses.push(bus);
        }
    }
    return uniqueBuses;

}



// SEARCH BUSES

function searchBuses(from, to, date) {

    let resultsDiv = document.getElementById("busSearchResults");

    resultsDiv.innerHTML =
        "<p class='text-center'>Searching buses...</p>";


    let searchUrl = baseUrl +
        "/searchBus2?fromLocation=" + from +
        "&toLocation=" + to +
        "&travelDate=" + encodeURIComponent(date);


    console.log("Search URL:", searchUrl);


    fetch(searchUrl)

        .then(function(response) {

            if (!response.ok) {
                throw new Error("Bus search failed");
            }

            return response.json();

        })

        .then(function(data) {

            console.log("Original Bus Search Results:", data);

            resultsDiv.innerHTML = "";

            // Remove duplicate buses
            busSearchData = removeDuplicateBuses(data);

            console.log("Unique Bus Results:", busSearchData);


            if (busSearchData.length == 0) {

                resultsDiv.innerHTML =
                    "<p class='text-center'>No buses available for this route and date.</p>";

            }

            else {

                for (let i = 0; i < busSearchData.length; i++) {

                    let bus = busSearchData[i];

                    let busCard = document.createElement("div");

                    busCard.className = "col-md-6 col-lg-4 mb-4";

                    busCard.innerHTML =

                        "<div class='card h-100 shadow-sm p-3'>" +

                        "<h5>" + bus.busName + "</h5>" +

                        "<p><strong>Vehicle:</strong> " +
                        bus.busVehicleNo + "</p>" +

                        "<p><strong>From:</strong> " +
                        bus.fromLocationName + "</p>" +

                        "<p><strong>To:</strong> " +
                        bus.toLocationName + "</p>" +

                        "<p><strong>Operator:</strong> " +
                        bus.vendorName + "</p>" +

                        "<p><strong>Departure:</strong> " +
                        bus.departureTime + "</p>" +

                        "<p><strong>Arrival:</strong> " +
                        bus.arrivalTime + "</p>" +

                        "<p><strong>Available Seats:</strong> " +
                        bus.availableSeats + "</p>" +

                        "<h5 class='text-primary'>Rs. " +
                        bus.price + "</h5>" +

                        "<button class='btn btn-primary select-seat-btn' " +
                        "onclick='goToSeats(" + i + ")'>" +

                        "Select Seats</button>" +

                        "</div>";


                    resultsDiv.appendChild(busCard);
                }
            }
        })

        .catch(function(error) {

            console.log("Bus search error:", error);

            resultsDiv.innerHTML =
                "<p class='text-center text-danger'>" +
                "Unable to search buses. Please try again.</p>";

        });

}



// GO TO SEAT SELECTION PAGE

function goToSeats(index) {

    let selectedBus = busSearchData[index];

    if (!selectedBus) {
        alert("Please select a valid bus!");
        return;
    }
    localStorage.setItem("selectedBus", JSON.stringify(selectedBus));
    window.location.href = "passenger/buses.html";

}


// BUS SEARCH FORM

document.getElementById("busSearchForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        let fromLocation =document.getElementById("fromLocation").value;
        let toLocation =document.getElementById("toLocation").value;
        let travelDate =document.getElementById("travelDate").value;


        if (
            fromLocation == "" ||
            toLocation == "" ||
            travelDate == ""
        ) {
            alert("Please select all search details!");
        }

        else if (fromLocation == toLocation) {
            alert("Starting point and destination cannot be the same!");
        }

        else {
            searchBuses(fromLocation, toLocation, travelDate);
            document.getElementById("busResultsSection").scrollIntoView({
                behavior: "smooth"
            });
        }
    });



// PAGE LOAD
loadBusLocations();
