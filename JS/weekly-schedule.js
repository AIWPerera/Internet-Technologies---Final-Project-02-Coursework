//  DAILY BUS TIMETABLE

var API_URL = "https://projectapi.gerasim.in/api/BusBooking";
var vendorId = 1669;

var uniqueBuses = [];

var locations = [
    "Colombo Fort",
    "Kandy",
    "Galle",
    "Matara",
    "Negombo",
    "Anuradhapura",
    "Badulla",
    "Jaffna"
];


// GET FIELD

function getField(obj, names) {

    if (!obj) {
        return "";
    }

    if (typeof names === "string") {
        names = [names];
    }

    for (var i = 0; i < names.length; i++) {

        for (var key in obj) {

            if (key.toLowerCase() === names[i].toLowerCase()) {

                if (obj[key] !== null && obj[key] !== undefined) {
                    return obj[key];
                }
            }
        }
    }

    return "";
}




// GET ARRAY

function getArray(data) {

    if (Array.isArray(data)) {
        return data;
    }

    if (data && typeof data === "object") {

        if (Array.isArray(data.data)) return data.data;
        if (Array.isArray(data.result)) return data.result;
        if (Array.isArray(data.items)) return data.items;
        if (Array.isArray(data.busSchedules)) return data.busSchedules;
        if (Array.isArray(data.$values)) return data.$values;
    }

    return [];
}



// FORMAT TIME


function formatBusTime(value) {

    if (!value) {
        return "-";
    }

    var match = String(value).match(/T(\d{2}:\d{2})/);

    if (match) {
        return match[1];
    }

    var date = new Date(value);

    if (!isNaN(date.getTime())) {

        var hours = String(date.getHours()).padStart(2, "0");
        var minutes = String(date.getMinutes()).padStart(2, "0");

        return hours + ":" + minutes;
    }

    return String(value);
}


// GET LOCATION NAME

function getBusLocationName(bus, type) {

    var name;

    if (type === "from") {

        name = getField(bus, [
            "fromLocationName",
            "originLocationName",
            "fromName"
        ]);

        if (!name) {
            name = getField(bus, ["fromLocation"]);
        }

    } else {

        name = getField(bus, [
            "toLocationName",
            "destinationLocationName",
            "toName"
        ]);

        if (!name) {
            name = getField(bus, ["toLocation"]);
        }
    }

    if (name && typeof name === "object") {

        name = getField(name, [
            "locationName",
            "name",
            "cityName"
        ]);
    }

    // If API returns an ID instead of a name
    if (name !== "" && !isNaN(Number(name))) {

        var id = Number(name);

        var locationNames = {
            534: "Colombo Fort",
            535: "Kandy",
            538: "Galle",
            537: "Matara",
            629: "Negombo",
            631: "Anuradhapura",
            574: "Badulla",
            632: "Jaffna"
        };

        if (locationNames[id]) {
            return locationNames[id];
        }
    }

    return name || "-";
}



// LOAD DAILY SCHEDULES

function loadWeeklySchedule() {

    var table = document.getElementById("dailyScheduleTable");

    table.innerHTML =
        '<tr><td colspan="8" class="text-center">Loading buses...</td></tr>';

    fetch(API_URL + "/GetBusSchedules?vendorId=" + vendorId)

        .then(function(response) {

            if (!response.ok) {
                throw new Error("Schedule API request failed");
            }

            return response.json();

        })

        .then(function(data) {

            var schedules = getArray(data);

            console.log("API response:", data);
            console.log("API records:", schedules.length);

            uniqueBuses = [];

            for (var i = 0; i < schedules.length; i++) {

                var bus = schedules[i];

                var busVendorId = getField(bus, ["vendorId"]);

                // Only display this vendor's buses
                if (
                    busVendorId !== "" &&
                    String(busVendorId) !== String(vendorId)
                ) {
                    continue;
                }

                var busName = getField(bus, ["busName"]);
                var vehicleNo = getField(bus, ["busVehicleNo"]);

                var fromLocation = getBusLocationName(bus, "from");
                var toLocation = getBusLocationName(bus, "to");

                var departure = formatBusTime(
                    getField(bus, ["departureTime"])
                );

                var arrival = formatBusTime(
                    getField(bus, ["arrivalTime"])
                );

                var price = getField(bus, ["price"]);
                var seats = getField(bus, ["totalSeats"]);

                if (
                    !busName ||
                    !vehicleNo ||
                    fromLocation === "-" ||
                    toLocation === "-" ||
                    departure === "-"
                ) {
                    continue;
                }

                // Remove duplicates
                var duplicate = false;

                for (var j = 0; j < uniqueBuses.length; j++) {

                    var oldBus = uniqueBuses[j];

                    if (
                        String(oldBus.busVehicleNo) === String(vehicleNo) &&
                        oldBus.fromLocation.toLowerCase() === fromLocation.toLowerCase() &&
                        oldBus.toLocation.toLowerCase() === toLocation.toLowerCase() &&
                        oldBus.departureTime === departure &&
                        oldBus.arrivalTime === arrival
                    ) {
                        duplicate = true;
                        break;
                    }
                }

                if (!duplicate) {

                    uniqueBuses.push({

                        busName: busName,
                        busVehicleNo: vehicleNo,

                        fromLocation: fromLocation,
                        toLocation: toLocation,

                        departureTime: departure,
                        arrivalTime: arrival,

                        price: price,
                        totalSeats: seats

                    });
                }
            }

            // Sort by departure time
            uniqueBuses.sort(function(a, b) {

                return a.departureTime.localeCompare(b.departureTime);

            });

            // Fill only the required 8 locations
            var locationSelect =
                document.getElementById("locationFilter");

            locationSelect.innerHTML =
                '<option value="All">All Locations</option>';

            for (var i = 0; i < locations.length; i++) {

                locationSelect.innerHTML +=
                    '<option value="' + locations[i] + '">' +
                    locations[i] +
                    '</option>';
            }

            console.log("Unique buses:", uniqueBuses.length);

            displayDailySchedule();

        })

        .catch(function(error) {

            console.log("Schedule loading error:", error);

            table.innerHTML =
                '<tr><td colspan="8" class="text-center">Unable to load schedules. Check the browser console.</td></tr>';

        });
}
