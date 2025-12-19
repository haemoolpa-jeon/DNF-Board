# DNF Board Game - Project Structure

## 📁 Root Directory

```
DNF Board/
├── index.html              # Main game file (development version)
├── README.md               # Project overview and setup instructions
├── create-distribution.ps1 # PowerShell script to build dist folder
├── start-server.bat        # Windows batch file to start local server
├── start-server.ps1        # PowerShell script to start local server
│
├── assets/                 # Game assets (images, audio, fonts)
│   ├── audio/             # Sound effects and background music
│   ├── font/              # Custom fonts (DNF BitBit, SCDream)
│   └── images/            # Game images (tarot cards, logos, etc.)
│
├── css/                    # Stylesheets (source)
│   ├── main.css           # Main styles and layout
│   ├── board.css          # Board-specific styles
│   ├── animations.css     # Animation definitions
│   └── popups.css         # Popup and card styles
│
├── js/                     # JavaScript modules (source)
│   ├── main.js            # Main game initialization
│   ├── config.js          # Game configuration
│   ├── GameStateManager.js
│   ├── BoardManager.js
│   ├── EventHandler.js
│   ├── CardDeckManager.js
│   ├── UIManager.js
│   ├── MovementController.js
│   ├── AnimationController.js
│   ├── AudioManager.js
│   ├── InventoryManager.js
│   ├── AdminInventoryManager.js
│   ├── NotificationManager.js
│   ├── LogoManager.js
│   ├── BoardCustomization.js
│   └── TestManager.js
│
├── dist/                   # Distribution folder (production-ready)
│   ├── index.html         # Production game file
│   ├── README.md          # User guide (English)
│   ├── README_KR.md       # User guide (Korean)
│   ├── css/               # Compiled stylesheets
│   ├── js/                # Compiled JavaScript
│   └── assets/            # Optimized assets
│
├── docs/                   # Documentation
│   ├── README.md          # Documentation index
│   ├── QUICK_START.md     # Quick start guide
│   ├── USER_GUIDE.md      # User manual
│   ├── ADMIN_GUIDE.md     # Admin controls guide
│   ├── CUSTOMIZATION.md   # Customization guide
│   ├── TESTING.md         # Testing guide
│   ├── TROUBLESHOOTING.md # Common issues and solutions
│   ├── CHANGELOG.md       # Version history
│   ├── guides/            # Detailed guides
│   ├── features/          # Feature documentation
│   ├── bug-fixes/         # Bug fix documentation
│   ├── examples/          # Example files
│   └── archive/           # Archived old documentation
│
└── requirements/           # Project requirements and specs
    ├── 던파 보드게임.pdf
    ├── 컨셉안.docx
    └── [reference images]
```

## 🎯 Key Directories

### Source Files (Development)
- **Root:** Main development files
- **css/:** Source stylesheets
- **js/:** Source JavaScript modules
- **assets/:** Original assets

### Distribution (Production)
- **dist/:** Production-ready files for end users
- Contains optimized and compiled versions
- Ready to deploy or distribute

### Documentation
- **docs/:** All project documentation
- **docs/archive/:** Old documentation and unused files
- **docs/examples/:** Example customization files

### Requirements
- **requirements/:** Original project specifications and reference materials

## 🔧 Development Workflow

1. **Edit source files** in root directories (css/, js/, assets/)
2. **Test locally** using `start-server.bat` or `start-server.ps1`
3. **Build distribution** using `create-distribution.ps1`
4. **Distribute** the `dist/` folder to end users

## 📝 File Organization Rules

- Keep source files in root directories
- Keep documentation in `docs/`
- Keep production files in `dist/`
- Archive old files in `docs/archive/`
- Never mix source and distribution files

## 🚀 Quick Commands

### Start Development Server
```bash
# Windows
start-server.bat

# PowerShell
.\start-server.ps1
```

### Build Distribution
```bash
.\create-distribution.ps1
```

## 📦 Distribution Package

The `dist/` folder contains everything needed for end users:
- Optimized HTML, CSS, and JavaScript
- Compressed assets
- User documentation (English & Korean)
- No development files or documentation

## 🗂️ Archive Policy

Old documentation and unused files are moved to `docs/archive/` to keep the project clean while preserving history.

---

**Last Updated:** November 2025
