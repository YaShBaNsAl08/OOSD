const banner = document.getElementById("banner");

function showBanner(message, statusClass) {
  banner.textContent = message;
  banner.className = `status-banner show ${statusClass}`;

  if (statusClass === "online") {
    setTimeout(() => {
      banner.classList.remove("show");
    }, 2500);
  }
}

window.addEventListener("offline", () => {
  showBanner("You are offline", "offline");
});

window.addEventListener("online", () => {
  showBanner("Back online", "online");
});
