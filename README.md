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

## Look

The colours match the app's dark theme (`src/serverhaven/ui/Theme.java` in the app's repository).
`assets/banner.png` is `assets/banner-original.jpg` with its white background removed.
