import { initializeApp } from "https://www.gstatic.com/firebasejs/10.10.0/firebase-app.js";
import { getDatabase, ref, set, get } from "https://www.gstatic.com/firebasejs/10.10.0/firebase-database.js";
import DBConstants from "./DatabaseConstants.js";

const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "tractor-driver-data.firebaseapp.com",
    projectId: "tractor-driver-data",
    storageBucket: "tractor-driver-data.appspot.com",
    messagingSenderId: "688935767962",
    appId: "1:688935767962:web:d3d8d7569fd2470dfef423"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Get a reference to the database service
const db = getDatabase(app);

document.getElementById('submit').addEventListener('click', function (e) {
    // alert(" hi its coming");
    e.preventDefault();
    showProcessingPopup();
    const d = document.getElementById("tractd1").value;
    const drivername = document.getElementById("dname1").value;

    const customer = document.getElementById("cname").value;
    const day = document.getElementById("time").value;
    const price = document.getElementById("aname").value;
    const trips = document.getElementById("tractortrips").value;
    const wid = document.getElementById("wid10").value;
    const db1 = DBConstants.TractorTrips;
    const db2 = DBConstants.TractorAmount;
    if (d.length > 0 && drivername.length > 0 && customer.length > 0 && price.length > 0 && trips.length > 0) {
        // Set data to Firebase database
        const dataRefget = ref(db, `${db1}/${drivername}/`);
        const dataRefset = ref(db, `${db1}/${wid}`);

        set(dataRefset, {
            Date: d,
            CustomerName: customer,
            Shift: day,
            Driver: drivername,
            Price: price,
            Trips: trips
        })
            .then(() => {
                hideProcessingPopup();

                document.getElementById("form").reset();
                document.getElementById("paymentSuccessPopup5").style.display = "flex";
                // document.getElementById("done").style.display = "block";
                setTimeout(() => {
                    document.getElementById("paymentSuccessPopup5").style.display = "none";
                }, 3000);
                GetSystemId("wid10");
            })
            .catch((error) => {
                hideProcessingPopup();
                console.error("Error adding document: ", error);
                alert("An error occurred. Please try again.");
            });
    }
    else {
        hideProcessingPopup();
        alert("Please Enter All The Fields Properly");
    }
});

document.getElementById('amountdataentry2').addEventListener('click', function (e) {

    e.preventDefault();

    showProcessingPopup();

    const d = document.getElementById("tractd3").value;
    const person = document.getElementById("ptype").value;
    const description = document.getElementById("description").value;
    const partsamount = document.getElementById("partsamount").value;
    const wid = document.getElementById("wid40").value;

    const db1 = DBConstants.TractorTrips;


    if (
        d.length > 0 &&
        person.length > 0 &&
        description.length > 0 &&
        partsamount.length > 0
    ) {

        // Firebase reference
        const dataRefset = ref(db, `${db1}/${wid}`);
        const db3 = DBConstants.Homeexpenses;

        const dataRefsetexpenses = ref(db, `${db3}/${wid}`);

        set(dataRefsetexpenses, {
            Date: d,
            Name: "Sai Teja Parts" + "==>" + description,
            Price: partsamount,
            Farming: 0,
            Salary: 0,
            SalaryExp: 0,
            Jcb: partsamount,
            Home: 0,
            Type: "Jcb",
            PersonType: person
        });

        // Save Parts Data
        set(dataRefset, {

            Date: d,
            Driver: "Sai Teja Parts",
            person: person,
            Description: description,
            Amount: partsamount

        })
            .then(() => {

                hideProcessingPopup();
                document.getElementById("form4").reset();
                // Reset form
                document.getElementById("form2").reset();

                // Success popup
                document.getElementById("paymentSuccessPopup5").style.display = "flex";

                setTimeout(() => {
                    document.getElementById("paymentSuccessPopup5").style.display = "none";
                }, 3000);

                // Generate/Get next System ID
                GetSystemId("wid40");

            })
            .catch((error) => {

                hideProcessingPopup();

                console.error("Error adding document: ", error);

                alert("An error occurred. Please try again.");

            });

    }
    else {

        hideProcessingPopup();

        alert("Please Enter All The Fields Properly");

    }

});

export function editPartsData() {


    showProcessingPopup();

    const d = document.getElementById("partsEditDate").value;
    const person = document.getElementById("editPerson").value;
    const description = document.getElementById("editDescription").value;
    const partsamount = document.getElementById("editPartsAmount").value;
    const wid = document.getElementById("partsSystemId").value;

    const db1 = DBConstants.TractorTrips;
    const db3 = DBConstants.Homeexpenses;

    if (
        d.length > 0 &&
        person.length > 0 &&
        description.length > 0 &&
        partsamount.length > 0 &&
        wid.length > 0
    ) {

        // Tractor Trips reference
        const dataRefset = ref(db, `${db1}/${wid}`);

        // Home Expenses reference
        const dataRefsetexpenses = ref(db, `${db3}/${wid}`);


        // Update Tractor Trips / Sai Teja Parts Data
        const partsData = {
            Date: d,
            Driver: "Sai Teja Parts",
            person: person,
            Description: description,
            Amount: partsamount
        };


        // Update Home Expenses Data
        const expensesData = {
            Date: d,
            Name: "Sai Teja Parts" + "==>" + description,
            Price: partsamount,
            Farming: 0,
            Salary: 0,
            SalaryExp: 0,
            Jcb: partsamount,
            Home: 0,
            Type: "Jcb",
            PersonType: person
        };


        // Update both databases
        Promise.all([
            set(dataRefset, partsData),
            set(dataRefsetexpenses, expensesData)
        ])
            .then(() => {

                hideProcessingPopup();

                getDataBtn.click();

                // Close edit popup
                closePopup1();

                // Success popup
                document.getElementById("paymentSuccessPopup5").style.display = "flex";

                setTimeout(() => {
                    document.getElementById("paymentSuccessPopup5").style.display = "none";
                }, 3000);

            })
            .catch((error) => {

                hideProcessingPopup();

                console.error("Error updating document: ", error);

                alert("An error occurred. Please try again.");

            });

    }
    else {

        hideProcessingPopup();

        alert("Please Enter All The Fields Properly");

    }
}

window.editPartsData = editPartsData;

export function editDriverData(e) {
    // alert("Editing data...");
    e.preventDefault();
    showProcessingPopup();
    const d = document.getElementById("editdate").value;
    // alert(d);
    const sytemid = document.getElementById("sno").value;
    // const drivername = document.getElementById("drivername").value;
    const driverInput = document.getElementById("editdrivername");
    const drivername = driverInput.value.trim();
    const customer = document.getElementById("ecname").value;
    const day = document.getElementById("daytype").value;
    const price = document.getElementById("eprice").value;
    const trips = document.getElementById("etrips").value;

    const db1 = DBConstants.TractorTrips;
    const db2 = DBConstants.TractorAmount;
    // alert(d.length+" "+drivername.length+" "+customer.length+" "+price.length+" "+trips.length);
    if (d.length > 0 && drivername.length > 0 && customer.length > 0 && price.length > 0 && trips.length > 0) {
        // Set data to Firebase database
        const dataRefget = ref(db, `${db1}/${drivername}/`);
        const dataRefset = ref(db, `${db1}/${sytemid}`);

        set(dataRefset, {
            Date: d,
            CustomerName: customer,
            Shift: day,
            Driver: drivername,
            Price: price,
            Trips: trips
        })
            .then(() => {
                hideProcessingPopup();

                document.getElementById("form").reset();
                document.getElementById("paymentSuccessPopup5").style.display = "flex";
                // document.getElementById("done").style.display = "block";
                setTimeout(() => {
                    document.getElementById("paymentSuccessPopup5").style.display = "none";
                }, 3000);
                getDataBtn.click();
            })
            .catch((error) => {
                hideProcessingPopup();
                console.error("Error adding document: ", error);
                alert("An error occurred. Please try again.");
            });
    }
    else {
        hideProcessingPopup();
        alert("Please Enter All The Fields Properly for editing");
    }
}
window.editDriverData = editDriverData;
amountdataentry.addEventListener('click', function (e) {
    e.preventDefault();
    showProcessingPopup();
    const d = document.getElementById("tractd2").value;
    const drivername = document.getElementById("dname3").value;
    const pur = document.getElementById("pur").value;
    const amount = document.getElementById("amount").value;
    const wid = document.getElementById("wid30").value;
    const db2 = DBConstants.TractorAmount;

    // Set data to Firebase database
    if (d.length > 0 && drivername.length > 0 && amount.length > 0) {
        const dataRefget = ref(db, `${db2}/${drivername}/`);
        const dataRefset = ref(db, `${db2}/${wid}/`);

        set(dataRefset, {
            Date: d,
            Driver: drivername,
            Amount: amount,
            Purpose: pur
        })
            .then(() => {
                hideProcessingPopup();

                document.getElementById("form1").reset();
                document.getElementById("paymentSuccessPopup5").style.display = "flex";
                // document.getElementById("done").style.display = "block";
                setTimeout(() => {
                    document.getElementById("paymentSuccessPopup5").style.display = "none";
                }, 3000);
                GetSystemId("wid30");
            })
            .catch((error) => {
                hideProcessingPopup();
                console.error("Error adding document: ", error);
                alert("An error occurred. Please try again.");
            });
    }
    else {
        hideProcessingPopup();
        alert("Please Fill All The Fields");
    }
});

document.getElementById("savenewdriver").addEventListener("click", async function () {

    const driverId = document.getElementById("wid50").value.trim();
    const driverName = document.getElementById("drivername").value.trim();

    if (!driverId || !driverName) {
        alert("Please enter Driver ID and Driver Name");
        return;
    }

    try {
        showProcessingPopup();

        const driverRef = ref(db, DBConstants.TractorDriverDB);
        const snapshot = await get(driverRef);

        const allDrivers = snapshot.exists() ? snapshot.val() : {};

        // Check duplicate ID and Name
        for (const id in allDrivers) {

            const existingDriver = allDrivers[id];

            if (id === driverId) {
                hideProcessingPopup();
                alert("Driver ID already exists!");
                return;
            }

            if (existingDriver.Name?.trim().toLowerCase() === driverName.toLowerCase()) {
                hideProcessingPopup();
                document.getElementById("paymentSuccessPopup60").style.display = "flex";
                setTimeout(() => {
                    document.getElementById("paymentSuccessPopup60").style.display = "none";
                }, 3000);

                return;
            }
        }

        // Save new driver
        await set(ref(db, `${DBConstants.TractorDriverDB}/${driverId}`), {
            Name: driverName.toUpperCase(),
        });
        await window.loadDriverDropdown("dname1", "dname2", "dname3");
        document.getElementById("paymentSuccessPopup50").style.display = "flex";

        setTimeout(() => {
            document.getElementById("paymentSuccessPopup50").style.display = "none";
        }, 3000);

        hideProcessingPopup();
        GetSystemId("wid50");
        document.getElementById("drivername").value = "";

    } catch (error) {
        hideProcessingPopup();
        console.error("Error saving driver:", error);
        alert("Failed to save driver!");
    }
});

getDataBtn.addEventListener('click', async function () {

    const drivername = document.getElementById("dname2").value.trim();
    const customerTitle = document.querySelector(".customer-title");

    customerTitle.textContent = drivername;
    customerTitle.style.display = 'block';
    document.getElementById("screnshot1").style.display = "block";
    const db1 = DBConstants.TractorTrips;
    showProcessingPopup();
    if (!drivername || drivername === "select Driver Name") {
        hideProcessingPopup();
        alert("Please Select Driver Name");
        return;
    }

    try {
        const dataRefget = ref(db, db1);
        const snapshot = await get(dataRefget);

        if (!snapshot.exists()) {
            hideProcessingPopup();
            alert("No trips data available");
            return;
        }

        const allData = snapshot.val();
        const filteredData = {};

        // 🔍 SEARCH EACH ENTRY
        for (const uid in allData) {
            if (allData.hasOwnProperty(uid)) {
                const record = allData[uid];

                if (record.Driver.toLowerCase() === drivername.toLowerCase()) {
                    filteredData[uid] = record;
                }
            }
        }

        if (Object.keys(filteredData).length === 0) {
            hideProcessingPopup();
            alert(`No trips found for ${drivername}`);
            return;
        }
        hideProcessingPopup();
        // Send only matching records
        displaytripsdata(filteredData, drivername);

    } catch (error) {
        hideProcessingPopup();
        console.error("Error occurred while fetching data:", error);
        alert("Failed to load data");
    }
});


updatebtn.addEventListener('click', async function () {

    const drivername = document.getElementById("dname2").value.trim();
    const customerTitle = document.querySelector(".customer-title");

    customerTitle.textContent = drivername;
    customerTitle.style.display = 'block';
    document.getElementById("screnshot1").style.display = "block";
    const db1 = DBConstants.TractorTrips;
    showProcessingPopup();
    if (!drivername || drivername === "select Driver Name") {
        alert("Please Select Driver Name");
        return;
    }

    try {
        const dataRefget = ref(db, db1);
        const snapshot = await get(dataRefget);

        if (!snapshot.exists()) {
            hideProcessingPopup();
            alert("No trips data available");
            return;
        }

        const allData = snapshot.val();
        const filteredData = {};

        // 🔍 SEARCH EACH ENTRY
        for (const uid in allData) {
            if (allData.hasOwnProperty(uid)) {
                const record = allData[uid];

                if (record.Driver.toLowerCase() === drivername.toLowerCase()) {
                    filteredData[uid] = record;
                }
            }
        }

        if (Object.keys(filteredData).length === 0) {
            hideProcessingPopup();
            alert(`No trips found for ${drivername}`);
            return;
        }
        hideProcessingPopup();
        displayUpdatedtripsdata(filteredData, drivername);

    } catch (error) {
        hideProcessingPopup();
        console.error("Error occurred while fetching data:", error);
        alert("Failed to load data");
    }
});


getamount.addEventListener('click', async function () {

    const drivername = document.getElementById("dname2").value.trim();
    const db1 = DBConstants.TractorAmount;
    showProcessingPopup();
    if (!drivername || drivername === "select Driver Name") {
        hideProcessingPopup();
        alert("Please Select Driver Name");
        return;
    }

    try {
        const dataRefget = ref(db, db1);
        const snapshot = await get(dataRefget);

        if (!snapshot.exists()) {
            hideProcessingPopup();
            alert("No amount data available");
            return;
        }

        const allData = snapshot.val();
        const filteredData = {};

        // 🔍 SEARCH EACH UNIQUE ID ENTRY
        for (const uid in allData) {
            if (allData.hasOwnProperty(uid)) {
                const record = allData[uid];

                // match by driver
                if (record.Driver.toLowerCase() === drivername.toLowerCase()) {
                    filteredData[uid] = record;
                }
            }
        }

        if (Object.keys(filteredData).length === 0) {
            hideProcessingPopup();
            alert(`No amount records found for ${drivername}`);
            return;
        }

        // Send only matched data
        hideProcessingPopup();
        displayamountdata(filteredData);

    } catch (error) {
        hideProcessingPopup();
        console.error("Error occurred while fetching data:", error);
        alert("Failed to load amount data");
    }
});

getbal.addEventListener('click', async function () {

    const drivername = document.getElementById("dname2").value.trim();
    showProcessingPopup();

    if (!drivername || drivername === "select Driver Name") {
        hideProcessingPopup();
        alert("Please Select Driver Name");
        return;
    }

    try {
        const tripsRef = ref(db, DBConstants.TractorTrips);
        const amountRef = ref(db, DBConstants.TractorAmount);

        // Fetch BOTH at once
        const [tripsSnap, amountSnap] = await Promise.all([
            get(tripsRef),
            get(amountRef)
        ]);

        // -------- FILTER TRIPS --------
        let filteredTrips = {};
        if (tripsSnap.exists()) {
            const tripsData = tripsSnap.val();

            for (const uid in tripsData) {
                if (tripsData[uid].Driver.toLowerCase() === drivername.toLowerCase()) {
                    filteredTrips[uid] = tripsData[uid];
                }
            }
        }

        // -------- FILTER AMOUNTS --------
        let filteredAmounts = {};
        if (amountSnap.exists()) {
            const amountData = amountSnap.val();

            for (const uid in amountData) {
                if (amountData[uid].Driver.toLowerCase() === drivername.toLowerCase()) {
                    filteredAmounts[uid] = amountData[uid];
                }
            }
        }

        if (
            Object.keys(filteredTrips).length === 0 &&
            Object.keys(filteredAmounts).length === 0
        ) {
            hideProcessingPopup();
            alert("No data found for this driver");
            return;
        }

        // Send to UI functions
        hideProcessingPopup();
        displaybal1(filteredTrips, drivername);
        displaybal2(filteredAmounts);

    } catch (error) {
        hideProcessingPopup();
        console.error("Error occurred while fetching data:", error);
        alert("Failed to load balance data");
    }
});




