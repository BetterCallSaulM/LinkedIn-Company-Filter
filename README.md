# LinkedIn-Company-Filter - Chrome Extension

A Chrome extension that improves the LinkedIn job search experience by allowing users to block job listings from specific companies. Blocked jobs are hidden automatically across paginated results, with a live counter showing how many listings have been filtered out.

## Features

- Block companies by name (e.g. staffing agencies or unwanted employers)
- Automatically hides blocked job listings on LinkedIn job search pages
- Works across paginated results (no double-counting when navigating back and forth)
- Handles dynamic DOM updates caused by LinkedIn’s SPA behavior
- Persistent storage of blocked companies using Chrome Extension APIs
- Live counter showing how many jobs have been hidden

## Installation (Local)

1. Clone this repository
2. Open Chrome and go to chrome://extensions
3. Enable Developer Mode
4. Click Load unpacked
5. Select the project directory
6. Navigate to LinkedIn job search pages

## Example
![Example Gif](https://i.imgur.com/YckZjxU.gif)
