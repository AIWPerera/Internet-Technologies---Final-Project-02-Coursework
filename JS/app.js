
// BUSGO - BUS BOOKING SYSTEM

const baseUrl = "https://projectapi.gerasim.in/api/BusBooking";


// SRI LANKAN LOCATIONS

let sriLankanLocations = [
    "Colombo Fort",
    "Kandy",
    "Makumbura",
    "Matara",
    "Galle",
    "Negombo",
    "Anuradhapura",
    "Jaffna",
    "Trincomalee",
    "Batticaloa",
    "Ella",
    "Badulla",
    "Nuwara Eliya",
    "Kurunegala",
    "Ratnapura"
];


// LOAD BUS LOCATIONS

function loadBusLocations() {

    fetch(baseUrl + "/GetBusLocations")

        .then(function(response) {
            return response.json();
        })

        .then(function(data) {

            let fromDropdown = document.getElementById("fromLocation");
            let toDropdown = document.getElementById("toLocation");

            let addedLocations = [];

            for (let i = 0; i < data.length; i++) {

                let location = data[i];

                let isSriLankanLocation = false;

                // CHECK SRI LANKAN LOCATIONS

                for (let j = 0; j < sriLankanLocations.length; j++) {

                    if (location.locationName == sriLankanLocations[j]) {
                        isSriLankanLocation = true;
                    }

                }

                let locationExists = false;

                // CHECK DUPLICATE LOCATIONS

                for (let k = 0; k < addedLocations.length; k++) {

                    if (addedLocations[k] == location.locationName) {
                        locationExists = true;
                    }

                }

                // ADD LOCATIONS TO DROPDOWNS

                if (isSriLankanLocation == true && locationExists == false) {

                    addedLocations.push(location.locationName);

                    let option1 = document.createElement("option");

                    option1.value = location.locationId;
                    option1.text = location.locationName;

                    fromDropdown.appendChild(option1);


                    let option2 = document.createElement("option");

                    option2.value = location.locationId;
                    option2.text = location.locationName;

                    toDropdown.appendChild(option2);

                }

            }

            console.log("Sri Lankan bus locations loaded successfully");

        })

        .catch(function(error) {

            console.log("Error loading locations:", error);

        });

}


// BUS SEARCH FORM

document.getElementById("busSearchForm").addEventListener("submit", function(event) {

    // PREVENT PAGE RELOAD

    event.preventDefault();

    let fromLocation = document.getElementById("fromLocation").value;

    let toLocation = document.getElementById("toLocation").value;

    let travelDate = document.getElementById("travelDate").value;


    // CHECK SAME LOCATION

    if (fromLocation == toLocation) {

        alert("Starting point and destination cannot be the same!");

    } else {

        console.log("From Location:", fromLocation);

        console.log("To Location:", toLocation);

        console.log("Travel Date:", travelDate);

        alert("Search form submitted successfully!");

    }

});


// PAGE LOAD

loadBusLocations();
