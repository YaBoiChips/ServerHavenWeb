// Points each download link at the matching file of the newest GitHub release, so a new version needs no change here.
// If GitHub can't be reached (or its hourly limit for the visitor is used up), the links keep leading to the releases page.
const LATEST_RELEASE = "https://api.github.com/repos/YaBoiChips/ServerHaven/releases/latest";

fetch(LATEST_RELEASE)
    .then((response) => response.ok ? response.json() : Promise.reject(new Error(`GitHub answered ${response.status}`)))
    .then((release) => {
        for (const link of document.querySelectorAll("a[data-asset]")) {
            const asset = release.assets.find((a) => a.name.endsWith(link.dataset.asset));
            if (asset) {
                link.href = asset.browser_download_url;
            }
        }
    })
    .catch((error) => console.warn("The download links lead to the releases page instead:", error));

// Linux has three packages and a browser can't tell which distribution it is on, so the button lets the visitor pick.
const linuxButton = document.getElementById("linux-button");
const linuxOptions = document.getElementById("linux-options");

linuxButton.addEventListener("click", () => {
    linuxOptions.hidden = !linuxOptions.hidden;
    linuxButton.setAttribute("aria-expanded", String(!linuxOptions.hidden));
});
