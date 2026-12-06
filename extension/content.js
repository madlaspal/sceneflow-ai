
"use strict";

console.info("[SceneFlow AI] Extension loaded.");

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    const video = document.querySelector("video");

    if (!video) {
        sendResponse({
            success: false,
            error: "No video found."
        });
        return;
    }

    switch (message.action) {
        case "GET_STATUS":
            sendResponse({
                success: true,
                currentTime: video.currentTime,
                duration: video.duration,
                paused: video.paused
            });
            break;

        case "SKIP_FORWARD":
            video.currentTime = Math.min(
                video.currentTime + 10,
                video.duration
            );
            sendResponse({ success: true });
            break;

        case "SKIP_BACKWARD":
            video.currentTime = Math.max(
                video.currentTime - 10,
                0
            );
            sendResponse({ success: true });
            break;

        default:
            sendResponse({
                success: false,
                error: "Unknown action."
            });
    }
});
