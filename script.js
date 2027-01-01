
// Automatically update copyright year

document.getElementById("year").textContent =
    new Date().getFullYear();


// Send events to Google Analytics when configured

function trackEvent(eventName, parameters = {}) {

    if (typeof window.gtag === "function") {
        window.gtag("event", eventName, parameters);
    }

}


// Track business link clicks

document.querySelectorAll("[data-track]").forEach(link => {

    link.addEventListener("click", () => {

        trackEvent("business_link_click", {
            link_name: link.dataset.track,
            link_url: link.href
        });

    });

});


// Share page functionality

const shareButton = document.getElementById("shareButton");
const shareStatus = document.getElementById("shareStatus");

const pageURL =
    "https://amirms696.github.io/Toronto-Rug-Cleaning-Business/";

shareButton.addEventListener("click", async () => {

    try {

        if (navigator.share) {

            await navigator.share({
                title: "Toronto Rug Cleaning",
                text: "Connect with Toronto Rug Cleaning!",
                url: pageURL
            });

            shareStatus.textContent = "Thank you for sharing!";

            trackEvent("share_page", {
                method: "native_share"
            });

        } else {

            await navigator.clipboard.writeText(pageURL);

            shareStatus.textContent = "Link copied to clipboard!";

            trackEvent("share_page", {
                method: "clipboard"
            });

        }

    } catch (error) {

        if (error.name !== "AbortError") {

            shareStatus.textContent =
                "Please copy the page address from your browser.";

        }

    }

});
