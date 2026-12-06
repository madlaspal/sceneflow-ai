
"use strict";

const statusElement = document.getElementById("status");

async function sendAction(action) {
    try {
        const [tab] = await chrome.tabs.query({
            active: true,
            currentWindow: true
        });

        if (!tab || !tab.id) {
            throw new Error("No active tab.");
        }

        return await chrome.tabs.sendMessage(tab.id, {
            action
        });

    } catch (error) {
        return {
            success: false,
            error: "Open or refresh a YouTube video."
        };
    }
}

async function updateStatus() {
    const response = await sendAction("GET_STATUS");

    if (response?.success) {
        statusElement.textContent = "● YouTube video detected";
        statusElement.style.color = "#4ade80";
    } else {
        statusElement.textContent = "● No video detected";
        statusElement.style.color = "#f87171";
    }
}

async function skip(action) {
    const response = await sendAction(action);

    if (!response?.success) {
        statusElement.textContent =
            response?.error || "Action failed.";
        statusElement.style.color = "#f87171";
        return;
    }

    await updateStatus();
}

document.getElementById("forward")
    .addEventListener("click", () => {
        skip("SKIP_FORWARD");
    });

document.getElementById("backward")
    .addEventListener("click", () => {
        skip("SKIP_BACKWARD");
    });

updateStatus();
