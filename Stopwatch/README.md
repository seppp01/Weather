# Stopwatch with Lap Tracking

A fully-featured stopwatch application with lap recording capabilities. Track your time precisely with a clean, intuitive interface and dark mode support.

## Features

- **Precise Time Tracking**: Displays time in MM:SS:CS (minutes, seconds, centiseconds) format with 10ms accuracy
- **Start/Stop Controls**: Easily start and pause your timer
- **Lap Recording**: Record multiple laps while the timer is running
- **Lap Highlighting**:
  - 🟢 **Fastest lap** shown in green and bold
  - 🔴 **Slowest lap** shown in red and bold
- **Reset Function**: Clear all data and start fresh
- **Dark Mode Toggle**: Switch between light and dark themes with the 🌙 button
- **Scrollable Lap List**: View all recorded laps with automatic scrolling

## How to Use

1. **Open** `index.html` in your web browser
2. **Click Start** to begin timing
3. **Click Lap** to record intermediate times (must be running)
4. **Click Stop** to pause the timer
5. **Click Reset** to clear everything and start over
6. **Click 🌙** to toggle dark mode

## Controls

| Button | Function                                               |
| ------ | ------------------------------------------------------ |
| Start  | Begin or resume the timer                              |
| Lap    | Record current elapsed time (only works while running) |
| Stop   | Pause the timer                                        |
| Reset  | Clear all data and reset to 00:00:00                   |

## Files

- `index.html` - HTML structure with stopwatch layout
- `script.js` - JavaScript logic for timer, lap tracking, and highlighting
- `style.css` - Styling with dark mode support and lap highlighting

## Browser Compatibility

Works on all modern browsers that support:

- HTML5
- CSS3 (Flexbox, Grid)
- JavaScript (ES6+)

## License

Feel free to use and modify for personal or commercial projects.
