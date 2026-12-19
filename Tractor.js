

/* =========================================================
   SHANMUKHA EARTH MOVERS - OPTIMIZED JAVASCRIPT
   ========================================================= */

"use strict";

var photo = "";
var k1 = 0, k2 = 0, k3 = 0;
var p1 = 0, p2 = 0, p3 = 0, p4 = 0, k5 = 0;

var amounttaken = 0;
var totalamount = 0;
var totaltrips = 0;
var name1 = "";
var balance = 0;
var driver = "";

var x1 = 0, x2 = 0, x3 = 0;

var list = {
    "Def": "def",
    "Sai": "sai",
    "Batchu Raju": "raju",
    "venkanna": "venkanna",
    "swamy": "swamy",
    "Chinnodu": "chinnodu",
    "Abbulu": "abbulu",
    "Kick": "kick",
    "Nagu": "nagu1",
    "Radhakrishna": "radha",
    "srinu": "srinu",
    "chanti": "chanti",
    "Govindu": "govind",
    "(Pun)Nagu": "nagu2",
    "Nani": "nani",
    "Chittibabu": "chittibabu",
    "Ungarala Srinu": "usrinu"
};

/* ==================== COMMON HELPERS ==================== */

function getElement(id) {
    return document.getElementById(id);
}

function setDisplay(id, display) {
    var element = getElement(id);
    if (element) element.style.display = display;
}

function toNumber(value) {
    var number = Number(value);
    return Number.isFinite(number) ? number : 0;
}

function escapeHTML(value) {
    return String(value == null ? "" : value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function formatDateToNormal(dateString) {
    if (!dateString) return "-";

    var date = new Date(dateString);

    if (Number.isNaN(date.getTime())) return "-";

    var day = String(date.getDate()).padStart(2, "0");
    var month = String(date.getMonth() + 1).padStart(2, "0");
    var year = date.getFullYear();

    return day + "-" + month + "-" + year;
}

function dateSortValue(value) {
    var time = new Date(value).getTime();
    return Number.isNaN(time) ? 0 : time;
}

function getRecords(data) {
    if (!data || typeof data !== "object") return [];

    return Object.keys(data)
        .map(function (key) {
            return {
                key: key,
                record: data[key] || {}
            };
        })
        .sort(function (a, b) {
            return dateSortValue(a.record.Date) -
                dateSortValue(b.record.Date);
        });
}

function startProcessing() {
    if (typeof showProcessingPopup === "function") {
        showProcessingPopup();
    }
}

function stopProcessing() {
    if (typeof hideProcessingPopup === "function") {
        hideProcessingPopup();
    }
}

function renderTable(container, html) {
    if (!container) return;

    container.innerHTML = html;
    container.style.display = "block";
}

function makeCell(value, style) {
    return '<td style="' +
        (style || "font-weight:bold;font-size:25px;padding:15px") +
        '">' + escapeHTML(value) + "</td>";
}

function makeHeader(value, style) {
    return '<th style="' +
        (style || "font-weight:bold;font-size:25px;padding:15px") +
        '">' + escapeHTML(value) + "</th>";
}

/* ==================== FORM CONTROLS ==================== */

function box1() {
    var select = getElement("dname1");
    var otherDriver = getElement("driver1");

    if (!select || !otherDriver) return;

    k1 = 0;
    otherDriver.style.display =
        select.value === "Others" ? "block" : "none";
}

function addtrip() {
    var panel = getElement("list1");
    var button = getElement("b1");

    if (!panel || !button) return;

    x1 = x1 === 0 ? 1 : 0;

    panel.style.display = x1 ? "block" : "none";
    button.textContent = x1 ? "Close" : "Add Data";
}

function showdriver() {
    setDisplay("tripsdata", "none");
    setDisplay("amountdata", "none");
    setDisplay("driverbal", "none");

    var panel = getElement("list2");
    var button = getElement("b2");

    if (!panel || !button) return;

    x2 = x2 === 0 ? 1 : 0;

    panel.style.display = x2 ? "block" : "none";
    button.textContent = x2 ? "Close" : "Driver Data";
}

function addamount() {
    var panel = getElement("list3");
    var button = getElement("b3");

    if (!panel || !button) return;

    if (x3 === 0) {
        panel.style.display = "block";
        button.textContent = "Close";
        x3 = 1;
    } else {
        var form = getElement("form1");

        if (form) form.reset();

        panel.style.display = "none";
        button.textContent = "Amount Data";
        x3 = 0;
    }
}

/* ==================== TRANSLATION ==================== */

async function translateInput(elementId) {
    var input = getElement(elementId);

    if (!input) return;

    var content = input.value.trim();

    if (!content) return;

    var url =
        "https://api.mymemory.translated.net/get?q=" +
        encodeURIComponent(content) +
        "&langpair=en|te";

    try {
        var response = await fetch(url);

        if (!response.ok) {
            throw new Error("HTTP Error: " + response.status);
        }

        var data = await response.json();

        var translatedText =
            data &&
            data.responseData &&
            data.responseData.translatedText;

        if (translatedText) {
            input.value = translatedText;
        }
    } catch (error) {
        console.error("Translation failed:", error);
    }
}

function transalate() {
    return translateInput("cname");
}

function transalatepur() {
    return translateInput("pur");
}

/* ==================== DRIVER SELECTION ==================== */

function box2() {
    setDisplay("tripsdata", "none");
    setDisplay("amountdata", "none");
    setDisplay("driverbal", "none");

    var select = getElement("dname2");

    photo = select ? select.value : "";
}

function box3() {
    var select = getElement("dname3");
    var otherDriver = getElement("driver3");
    var button = getElement("btn3");

    k3 = 0;

    if (button) button.textContent = "Open";

    setDisplay("amountdata", "none");

    if (select && otherDriver) {
        otherDriver.style.display =
            select.value === "Others" ? "block" : "none";
    }
}

function removedone() {
    setTimeout(function () {
        setDisplay("done10", "none");
    }, 2000);
}

function removedone1() {
    setTimeout(function () {
        setDisplay("done5", "none");
    }, 2000);
}

function done() {
    // Retained for compatibility with existing code.
}

/* ==================== UPDATED TRIPS DISPLAY ==================== */

function displayUpdatedtripsdata(data, drivername) {
    startProcessing();

    try {
        setDisplay("screenshot", "block");

        var container = getElement("tripsdata");

        if (!container) return;

        var records = getRecords(data);
        var isParts =
            String(drivername || "").trim().toLowerCase() === "sai teja parts";

        var html = '<table border="1px" class="blodfont">';
        var sno = 1;
        var total = 0;
        var totalTripCount = 0;

        if (!isParts) {
            html +=
                "<tr>" +
                makeHeader("తోలకం", "font-weight:bold;font-size:25px") +
                makeHeader("తేదీ", "font-weight:bold;font-size:25px") +
                makeHeader("వినియోగదారుని పేరు", "font-weight:bold;font-size:25px") +
                makeHeader("పగలు/రాత్రి", "font-weight:bold;font-size:25px") +
                '<th style="display:none">Driver</th>' +
                makeHeader("ధర", "font-weight:bold;font-size:25px") +
                makeHeader("ట్రిప్పులు", "font-weight:bold;font-size:25px") +
                makeHeader("మొత్తం", "font-weight:bold;font-size:25px") +
                "</tr>";

            records.forEach(function (item) {
                var record = item.record;
                var trips = toNumber(record.Trips);
                var price = toNumber(record.Price);
                var rowTotal = trips * price;

                totalTripCount += trips;
                total += rowTotal;

                html +=
                    "<tr>" +
                    makeCell(sno++, "font-weight:bold;font-size:35px") +
                    makeCell(
                        formatDateToNormal(record.Date),
                        "font-weight:bold;font-size:35px;white-space:nowrap"
                    ) +
                    makeCell(record.CustomerName, "font-weight:bold;font-size:35px") +
                    makeCell(record.Shift, "font-weight:bold;font-size:35px") +
                    '<td style="display:none">' +
                    escapeHTML(record.Driver || "") +
                    "</td>" +
                    makeCell(price, "font-weight:bold;font-size:35px") +
                    makeCell(trips, "font-weight:bold;font-size:35px") +
                    makeCell(rowTotal, "font-weight:bold;font-size:35px") +
                    "</tr>";
            });

            html +=
                "<tr>" +
                '<td colspan="5" style="font-weight:bold;font-size:35px;text-align:right">' +
                "ట్రిప్పులు మొత్తానికి అయిన డబ్బులు</td>" +
                makeCell(totalTripCount, "font-weight:bold;font-size:35px") +
                makeCell(total, "font-weight:bold;font-size:35px") +
                "</tr>";
        } else {
            html +=
                "<tr>" +
                makeHeader("S.No", "font-weight:bold;font-size:25px") +
                makeHeader("Date", "font-weight:bold;font-size:25px") +
                makeHeader("Person", "font-weight:bold;font-size:25px") +
                makeHeader("Description", "font-weight:bold;font-size:25px") +
                makeHeader("Amount", "font-weight:bold;font-size:25px") +
                "</tr>";

            records.forEach(function (item) {
                var record = item.record;
                var amount = toNumber(record.Amount);

                total += amount;

                html +=
                    "<tr>" +
                    makeCell(sno++, "font-weight:bold;font-size:35px") +
                    makeCell(
                        formatDateToNormal(record.Date),
                        "font-weight:bold;font-size:35px;white-space:nowrap"
                    ) +
                    makeCell(record.person, "font-weight:bold;font-size:35px") +
                    makeCell(record.Description, "font-weight:bold;font-size:35px") +
                    makeCell(amount, "font-weight:bold;font-size:35px") +
                    "</tr>";
            });

            html +=
                "<tr>" +
                '<td colspan="4" style="font-weight:bold;font-size:35px;text-align:right">Total Amount</td>' +
                makeCell(total, "font-weight:bold;font-size:35px") +
                "</tr>";
        }

        html += "</table>";

        renderTable(container, html);
    } finally {
        stopProcessing();
    }
}

/* ==================== TRIPS / PARTS DATA ==================== */

function displaytripsdata(data, drivername) {
    startProcessing();

    try {
        driver = drivername || "";

        var title = document.querySelector(".customer-title");

        if (title) {
            title.textContent = driver;
        }

        setDisplay("screenshot", "block");

        var container = getElement("tripsdata");

        if (!container) return;

        var records = getRecords(data);
        var isParts =
            String(drivername || "").trim().toLowerCase() === "sai teja parts";

        var html = '<table border="1px" class="blodfont">';
        var sno = 1;
        var total = 0;
        var totalTripCount = 0;

        if (isParts) {
            html +=
                "<tr>" +
                makeHeader("S.No") +
                makeHeader("Parts ID") +
                makeHeader("Date") +
                makeHeader("Person") +
                makeHeader("Description") +
                makeHeader("Edit") +
                makeHeader("Amount") +
                "</tr>";

            records.forEach(function (item) {
                var record = item.record;
                var amount = toNumber(record.Amount);

                total += amount;

                html +=
                    "<tr>" +
                    makeCell(sno++) +
                    makeCell(item.key) +
                    makeCell(
                        formatDateToNormal(record.Date),
                        "font-weight:bold;font-size:25px;padding:15px;white-space:nowrap"
                    ) +
                    makeCell(record.person) +
                    makeCell(record.Description) +
                    '<td style="font-weight:bold;font-size:25px;padding:15px">' +
                    '<button type="button" class="edit" onclick="openPopup13(this)">Edit</button>' +
                    "</td>" +
                    makeCell(amount) +
                    "</tr>";
            });

            html +=
                "<tr>" +
                '<td colspan="6" style="font-weight:bold;font-size:25px;padding:15px;text-align:right">Total Amount</td>' +
                makeCell(total) +
                "</tr>";
        } else {
            html +=
                "<tr>" +
                makeHeader("తోలకం") +
                makeHeader("తోలకం ID") +
                makeHeader("తేదీ") +
                makeHeader("వినియోగదారుని పేరు") +
                makeHeader("పగలు/రాత్రి") +
                makeHeader("సవరించు") +
                makeHeader("ధర") +
                makeHeader("ట్రిప్పులు") +
                makeHeader("మొత్తం") +
                "</tr>";

            records.forEach(function (item) {
                var record = item.record;
                var trips = toNumber(record.Trips);
                var price = toNumber(record.Price);
                var rowTotal = trips * price;

                totalTripCount += trips;
                total += rowTotal;

                html +=
                    "<tr>" +
                    makeCell(sno++) +
                    makeCell(item.key) +
                    makeCell(
                        formatDateToNormal(record.Date),
                        "font-weight:bold;font-size:25px;padding:15px;white-space:nowrap"
                    ) +
                    makeCell(record.CustomerName) +
                    makeCell(record.Shift) +
                    '<td style="display:none">' +
                    escapeHTML(record.Driver || drivername || "") +
                    "</td>" +
                    '<td style="font-weight:bold;font-size:25px;padding:15px">' +
                    '<button type="button" class="edit" onclick="openPopup12(this)">Edit</button>' +
                    "</td>" +
                    makeCell(price) +
                    makeCell(trips) +
                    makeCell(rowTotal) +
                    "</tr>";
            });

            html +=
                "<tr>" +
                '<td colspan="7" style="font-weight:bold;font-size:25px;padding:15px;text-align:right">మొత్తం</td>' +
                makeCell(totalTripCount) +
                makeCell(total) +
                "</tr>";
        }

        html += "</table>";

        renderTable(container, html);
    } finally {
        stopProcessing();
    }
}

/* ==================== AMOUNT WITHDRAWAL DATA ==================== */

function displayamountdata(data) {
    startProcessing();

    try {
        var container = getElement("amountdata");

        if (!container) return;

        var records = getRecords(data);

        var html =
            '<table border="1px" class="blodfont">' +
            "<tr>" +
            makeHeader("తోలకం") +
            makeHeader("తేదీ") +
            makeHeader("కారణం") +
            makeHeader("డబ్బులు తీసుకున్నవి") +
            "</tr>";

        var sno = 1;
        var total = 0;

        records.forEach(function (item) {
            var record = item.record;
            var amount = toNumber(record.Amount);

            total += amount;

            html +=
                "<tr>" +
                makeCell(sno++) +
                makeCell(formatDateToNormal(record.Date)) +
                makeCell(record.Purpose || "-") +
                makeCell(amount) +
                "</tr>";
        });

        html +=
            "<tr>" +
            '<td colspan="3" style="font-weight:bold;font-size:25px">మొత్తం డబ్బులు తీసుకున్నవి</td>' +
            makeCell(total) +
            "</tr>" +
            "</table>";

        renderTable(container, html);
    } finally {
        stopProcessing();
    }
}

/* ==================== BALANCE CALCULATIONS ==================== */

function displaybal1(data, n) {
    name1 = n || "";

    totaltrips = 0;
    totalamount = 0;

    if (name1.trim().toLowerCase() === "sai teja parts") {
        displaybal3(data);
        return;
    }

    getRecords(data).forEach(function (item) {
        var record = item.record;
        var trips = toNumber(record.Trips);
        var price = toNumber(record.Price);

        totaltrips += trips;
        totalamount += trips * price;
    });

    done();
    displaybalanacedata();
}

function displaybal3(data) {
    totaltrips = 0;
    totalamount = 0;

    getRecords(data).forEach(function (item) {
        totalamount += toNumber(item.record.Amount);
    });

    done();
    displaybalanacedata();
}

function displaybal2(data) {
    amounttaken = 0;

    getRecords(data).forEach(function (item) {
        amounttaken += toNumber(item.record.Amount);
    });

    done();
    displaybalanacedata();
}

function displaybalanacedata() {
    startProcessing();

    try {
        var container = getElement("driverbal");

        if (!container) return;

        balance = totalamount - amounttaken;

        var html =
            '<table border="1px" class="blodfont1">' +
            "<tr>" +
            makeHeader("యజమాని పేరు") +
            makeHeader("ట్రిప్పులు") +
            makeHeader("మొత్తం డబ్బులు") +
            makeHeader("డబ్బులు ఇచ్చినవి") +
            makeHeader("ఇవ్వాల్సిన డబ్బులు") +
            "</tr>" +
            "<tr>" +
            makeCell(name1) +
            makeCell(totaltrips) +
            makeCell(totalamount) +
            makeCell(amounttaken) +
            makeCell(balance) +
            "</tr>" +
            "</table>";

        renderTable(container, html);
    } finally {
        stopProcessing();
    }
}

/* ==================== NO-DATA MESSAGES ==================== */

function NoDatatrips() {
    setDisplay("def1", "block");
}

function NoDataamount() {
    setDisplay("def2", "block");
}

function NoDatabal() {
    setDisplay("def3", "block");
}