# Server Haven website

The landing page for [Server Haven](https://github.com/YaBoiChips/ServerHaven). It is plain HTML, CSS and JavaScript, so there
is nothing to build or install: open `index.html` in a browser.

## Downloads

`script.js` asks GitHub for the latest release of the Server Haven repository and points the buttons at its files:

| Button | File of the release |
| --- | --- |
| Download for Windows | `.msi` |
| Download for Linux, then Debian, Ubuntu, Linux Mint | `.deb` |
| Download for Linux, then Fedora | `.rpm` |
| Download for Linux, then any other distribution | `.tar.gz` |

A new release is picked up without changing this page. Files are matched by their ending, and the app's releases have to stay
public. If GitHub can't be reached, the links lead to the releases page instead.

## Screenshots and guides

The pictures in `assets/screenshots` are of Server Haven 1.0.5 with example servers and players (the console shows a
stand-in server, not a real Minecraft one). Retake them when the app's screens change, and keep the install guide in step
with the app's README.

## Ads

The page loads Google AdSense for publisher `pub-9297657558440366`. `ads.txt` has to be reachable at the top of the domain
(`yourdomain.com/ads.txt`), and `privacy.html` has to stay linked from the page. The banner space still holds a placeholder:
the comment above it in `index.html` has the code to use once there is an ad unit.

## Look

The colours match the app's dark theme (`src/serverhaven/ui/Theme.java` in the app's repository).
`assets/banner.png` is `assets/banner-original.jpg` with its white background removed.
