# How to Run DNF Board Game

## ⚠️ Important: CORS Issue

The game **cannot** be opened directly by double-clicking `index.html` due to browser security restrictions (CORS policy). You **must** run it through a local web server.

## 🚀 Quick Start (Easiest Methods)

### Method 1: Use the Provided Scripts (Recommended)

**Windows:**
- Double-click `start-server.bat` or `start-server.ps1`
- Open browser to: `http://localhost:8000/dist/index.html`

### Method 2: VS Code Live Server (If using VS Code)

1. Install "Live Server" extension in VS Code
2. Right-click on `dist/index.html`
3. Select "Open with Live Server"

### Method 3: Python (If installed)

```bash
# Navigate to project folder
cd "C:\Users\HSJEON\Documents\GitHub\DNF Board"

# Start server
python -m http.server 8000

# Open browser to: http://localhost:8000/dist/index.html
```

### Method 4: Node.js http-server (If Node.js installed)

```bash
# Install http-server globally (one time)
npm install -g http-server

# Start server
http-server -p 8000

# Open browser to: http://localhost:8000/dist/index.html
```

## 📁 File Structure

```
DNF Board/
├── dist/                    # Production files (use this)
│   ├── index.html          # Main game file
│   ├── css/
│   ├── js/
│   ├── assets/
│   └── data/
├── js/                      # Source JavaScript
├── css/                     # Source CSS
├── assets/                  # Source assets
├── data/                    # Source data
├── start-server.bat         # Windows batch server
├── start-server.ps1         # PowerShell server
└── HOW_TO_RUN.md           # This file
```

## 🎮 Admin Panel Features

Once the game is running, you can access:

- **Dice Controls**: Manual dice input for testing
- **Lap Controls**: Adjust player laps
- **Font Size Controls**: Adjust card text size (NEW!)
- **Audio Controls**: Volume and mute
- **Logo Language**: Switch between Korean/English
- **Test Mode**: Test all cards and events
- **Inventory Management**: Add/remove prizes

## 🐛 Troubleshooting

### "Failed to fetch" or CORS Error
- **Solution**: You must use a web server (see methods above)
- **Don't**: Open `index.html` directly from file explorer

### Python not found
- **Solution**: Install Python from https://www.python.org/downloads/
- **Alternative**: Use VS Code Live Server or Node.js http-server

### Port 8000 already in use
- **Solution**: Use a different port:
  - Python: `python -m http.server 8080`
  - http-server: `http-server -p 8080`
  - Then open: `http://localhost:8080/dist/index.html`

### Game not loading
1. Check browser console (F12) for errors
2. Verify you're accessing `dist/index.html` not root `index.html`
3. Clear browser cache (Ctrl+Shift+Delete)
4. Try a different browser

## 📝 Recent Updates

- ✅ Font size controls in admin panel
- ✅ Danjin pot popup resized (narrower, taller, larger pots)
- ✅ Item selector popup width matched
- ✅ Card description line breaks fixed
- ✅ Test panel card buttons working

## 💡 Tips

- Use **Chrome** or **Edge** for best compatibility
- Press **F11** for fullscreen mode during streaming
- Use **F12** to open developer console for debugging
- Admin panel is on the right side of the screen
