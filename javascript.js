/* =========================================
   WELCOME PAGE
========================================= */
const userForm = document.getElementById("userForm");

if (userForm) {
    userForm.addEventListener("submit", function (event) {
        // Stop the form from refreshing the page
        event.preventDefault();

        // Get user input
        const userId = document.getElementById("userId").value.trim();
        const userName = document.getElementById("userName").value.trim();
        const errorMessage = document.getElementById("errorMessage");

        // Check if fields are empty
        if (userId === "" || userName === "") {
            errorMessage.textContent = "Please enter your ID and Name.";
            return;
        }

        // Check ID format
        if (!/^\d+$/.test(userId)) {
            errorMessage.textContent = "ID must contain numbers only.";
            return;
        }

        // Check ID length
        if (userId.length < 5) {
            errorMessage.textContent = "Please enter a valid ID.";
            return;
        }

        // Save user information
        localStorage.setItem("userId", userId);
        localStorage.setItem("userName", userName);

        // Go to Home Page
        window.location.href = "index.html";
    });
}

/* =========================================
   ALL PAGES - User Display Logic
========================================= */

// 1. Get elements (they might not exist on some pages, which is normal)
const displayName = document.getElementById("displayName");
const displayId = document.getElementById("displayId");
const userCircle = document.getElementById("userCircle");

// 2. Get saved data
const savedName = localStorage.getItem("userName");
const savedId = localStorage.getItem("userId");

// 3. Check login status
if (!savedName || !savedId) {
    // Redirect to welcome page only if we are not already there
    if (!window.location.href.includes("Welcome_Page.html")) {
        window.location.href = "Welcome_Page.html";
    }
} else {
    // 4. Update elements only if they exist on the current page

    // Update name (if the element exists)
    if (displayName) {
        displayName.textContent = savedName;
    }

    // Update ID (if the element exists)
    if (displayId) {
        displayId.textContent = savedId;
    }

    // Update the first letter in the circle (if the element exists)
    if (userCircle) {
        userCircle.textContent = savedName.charAt(0).toUpperCase();
    }
}

/* =========================================
   SIDEBAR
========================================= */
const menuButton = document.getElementById("menuButton");
const closeMenu = document.getElementById("closeMenu");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

if (menuButton) {
    menuButton.addEventListener("click", function () {
        sidebar.classList.add("open");
        overlay.classList.add("show");
    });
}

if (closeMenu) {
    closeMenu.addEventListener("click", function () {
        sidebar.classList.remove("open");
        overlay.classList.remove("show");
    });
}

if (overlay) {
    overlay.addEventListener("click", function () {
        sidebar.classList.remove("open");
        overlay.classList.remove("show");
    });
}

/* =========================================
   CARD BUTTONS
========================================= */
function showCardMessage(cardName) {
    const cardMessage = document.getElementById("cardMessage");
    if (cardMessage) {
        cardMessage.textContent = "You selected: " + cardName;
    }
}

/* =========================================
   LOGOUT
========================================= */
const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {
    logoutButton.addEventListener("click", function () {
        // Remove saved user information
        localStorage.removeItem("userId");
        localStorage.removeItem("userName");

        // Return to Welcome Page
        window.location.href = "Welcome_Page.html";
    });
}
/* =========================================
   REPORT BUTTON
========================================= */

function showReportMessage() {

    const message =
        document.getElementById("reportMessage");

    if (message) {

        message.textContent =
            "Report selected successfully.";

    }

}


/* =========================================
   SETTINGS PAGE
========================================= */

const settingsName =
    document.getElementById("settingsName");

const settingsId =
    document.getElementById("settingsId");

const saveSettings =
    document.getElementById("saveSettings");


if (settingsName && settingsId) {

    const savedName =
        localStorage.getItem("userName");

    const savedId =
        localStorage.getItem("userId");


    if (savedName) {

        settingsName.value = savedName;

    }


    if (savedId) {

        settingsId.value = savedId;

    }

}


/* Save Settings */

if (saveSettings) {

    saveSettings.addEventListener("click", function () {

        const newName =
            settingsName.value.trim();

        const message =
            document.getElementById("settingsMessage");


        if (newName === "") {

            message.textContent =
                "Name cannot be empty.";

            return;

        }


        localStorage.setItem(
            "userName",
            newName
        );


        message.textContent =
            "Settings saved successfully.";

    });

}


/* =========================================
   FONT SIZE
========================================= */

const fontSize =
    document.getElementById("fontSize");


if (fontSize) {

    fontSize.addEventListener("change", function () {

        if (fontSize.value === "large") {

            document.body.style.fontSize = "18px";

        }

        else if (fontSize.value === "small") {

            document.body.style.fontSize = "14px";

        }

        else {

            document.body.style.fontSize = "16px";

        }

    });

}