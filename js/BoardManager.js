/**
 * BoardManager - Manages board layout and rendering
 * Handles the game board layout, tile configuration, and rendering
 */

class BoardManager {
  constructor(boardConfig) {
    this.config = boardConfig;
    this.board = [];
    this.boardElement = null;
    this.initializeBoard();
  }

  /**
   * Initialize the board with all tiles
   */
  initializeBoard() {
    // Create 24 tiles (rectangular border)
    for (let position = 0; position < this.config.totalTiles; position++) {
      const tile = this.createTile(position);
      this.board.push(tile);
    }
  }

  /**
   * Convert linear position (0-23) to grid coordinates for border layout
   * Border layout: 7 tiles on top, 5 on right, 7 on bottom, 5 on left
   * @param {number} position - Linear position (0-23)
   * @returns {Object} {row, col} grid coordinates
   */
  positionToGridCoords(position) {
    // Top row: positions 0-6 (left to right)
    if (position <= 6) {
      return { row: 0, col: position };
    }
    // Right column: positions 7-11 (top to bottom, excluding corners)
    else if (position <= 11) {
      return { row: position - 6, col: 6 };
    }
    // Bottom row: positions 12-18 (right to left)
    else if (position <= 18) {
      return { row: 6, col: 18 - position };
    }
    // Left column: positions 19-23 (bottom to top, excluding corners)
    else {
      return { row: 24 - position, col: 0 };
    }
  }

  /**
   * Create a tile object with position, type, and event data
   */
  createTile(position) {
    const tile = {
      position: position,
      type: this.determineTileType(position),
      image: null,
      eventData: {},
      isCorner: this.isCornerTile(position),
      isSpecial: false,
    };

    // Set image and event data based on type
    this.configureTile(tile);

    return tile;
  }

  /**
   * Determine the type of tile based on position
   */
  determineTileType(position) {
    // Check special corner tiles
    if (position === this.config.specialTiles.danjin) return "danjin";
    if (position === this.config.specialTiles.abyss) return "abyss";
    if (position === this.config.specialTiles.diceFate) return "diceFate";
    if (position === this.config.specialTiles.luck) return "luck";

    // Check golden tiles
    if (this.config.tileTypes.golden.includes(position)) return "golden";

    // Check mission tiles
    if (this.config.tileTypes.mission.includes(position)) return "mission";

    // Check penalty tiles
    if (this.config.tileTypes.penalty.includes(position)) return "penalty";

    // Check move tiles
    const moveTile = this.config.tileTypes.move.find(
      (m) => m.position === position
    );
    if (moveTile) return "move";

    // Default to standard tile
    return "standard";
  }

  /**
   * Configure tile with image and event data based on type
   */
  configureTile(tile) {
    const type = tile.type;
    tile.isSpecial = type !== "standard";

    switch (type) {
      case "danjin":
        tile.image = TILE_IMAGES.danjin;
        tile.eventData = { type: "danjin" };
        break;

      case "abyss":
        tile.image = TILE_IMAGES.abyss;
        tile.eventData = { type: "abyss" };
        break;

      case "diceFate":
        tile.image = TILE_IMAGES.reset; // Using reset image for dice fate
        tile.eventData = { type: "diceFate" };
        break;

      case "luck":
        tile.image = TILE_IMAGES.luck;
        tile.eventData = { type: "luck" };
        break;

      case "golden":
        tile.image = TILE_IMAGES.golden;
        tile.eventData = { type: "golden" };
        break;

      case "mission":
        tile.image = TILE_IMAGES.mission;
        tile.eventData = {
          type: "mission",
          missionType: Math.random() < 0.5 ? "audience" : "solo",
        };
        break;

      case "penalty":
        tile.image = TILE_IMAGES.penalty;
        tile.eventData = {
          type: "penalty",
          penaltyText:
            PENALTY_TEXTS[Math.floor(Math.random() * PENALTY_TEXTS.length)],
        };
        break;

      case "move":
        const moveData = this.config.tileTypes.move.find(
          (m) => m.position === tile.position
        );
        tile.image =
          moveData.direction === "forward"
            ? TILE_IMAGES.moveForward
            : TILE_IMAGES.moveBackward;
        tile.eventData = {
          type: "move",
          steps: moveData.steps,
          direction: moveData.direction,
        };
        break;

      case "standard":
      default:
        tile.image = TILE_IMAGES.standard;
        tile.eventData = { type: "standard" };
        break;
    }
  }

  /**
   * Check if a position is a corner tile
   */
  isCornerTile(position) {
    return (
      position === 0 || position === 6 || position === 12 || position === 18
    );
  }

  /**
   * Get tile at specific position
   */
  getTile(position) {
    if (position < 0 || position >= this.config.totalTiles) {
      console.error(`Invalid tile position: ${position}`);
      return null;
    }
    return this.board[position];
  }

  /**
   * Get tile type at specific position
   */
  getTileType(position) {
    const tile = this.getTile(position);
    return tile ? tile.type : null;
  }

  /**
   * Get all special tiles
   */
  getSpecialTiles() {
    return this.board.filter((tile) => tile.isSpecial);
  }

  /**
   * Render the board to the DOM
   */
  renderBoard() {
    this.boardElement = document.getElementById("game-board");
    if (!this.boardElement) {
      console.error("Board element not found");
      return;
    }

    // Clear existing content
    this.boardElement.innerHTML = "";

    // Create 7x7 grid but only render tiles on the border
    for (let row = 0; row < 7; row++) {
      for (let col = 0; col < 7; col++) {
        // Check if this position is on the border
        const isBorder = row === 0 || row === 6 || col === 0 || col === 6;

        if (isBorder) {
          // Find the tile for this grid position
          const position = this.gridCoordsToPosition(row, col);
          const tile = this.board[position];

          if (tile) {
            const tileElement = this.createTileElement(tile);
            this.boardElement.appendChild(tileElement);
          }
        } else {
          // Create empty cell for middle area
          const emptyCell = document.createElement("div");
          emptyCell.className = "tile-empty";
          this.boardElement.appendChild(emptyCell);
        }
      }
    }
  }

  /**
   * Convert grid coordinates to linear position (0-23)
   * @param {number} row - Row index (0-6)
   * @param {number} col - Column index (0-6)
   * @returns {number} Linear position
   */
  gridCoordsToPosition(row, col) {
    // Top row: positions 0-6
    if (row === 0) {
      return col;
    }
    // Right column: positions 7-11 (excluding top-right corner)
    else if (col === 6 && row < 6) {
      return 6 + row;
    }
    // Bottom row: positions 12-18 (right to left)
    else if (row === 6) {
      return 18 - col;
    }
    // Left column: positions 19-23 (excluding bottom-left corner)
    else if (col === 0 && row > 0) {
      return 24 - row;
    }

    return -1; // Invalid position (middle area)
  }

  /**
   * Create a DOM element for a tile
   */
  createTileElement(tile) {
    const tileDiv = document.createElement("div");
    tileDiv.className = `tile tile-${tile.type}`;
    tileDiv.dataset.position = tile.position;
    tileDiv.dataset.tileIndex = tile.position; // For NotificationManager

    // Add corner class if applicable
    if (tile.isCorner) {
      tileDiv.classList.add("tile-corner");
    }

    // Add special class if applicable
    if (tile.isSpecial) {
      tileDiv.classList.add("tile-special");
    }

    // Create layered structure: background + character
    
    // Background layer
    const backgroundLayer = document.createElement("div");
    backgroundLayer.className = "tile-background";
    
    // Try multiple formats for background (jpg, png, gif)
    const bgFormats = ['jpg', 'png', 'gif'];
    const bgBasePath = `assets/images/tiles/tile_backgrounds/tile_${tile.position}/background`;
    
    // Try to load background image with fallback formats
    this.loadImageWithFallback(backgroundLayer, bgBasePath, bgFormats, true);
    
    tileDiv.appendChild(backgroundLayer);

    // Character layer (centered on top)
    const characterLayer = document.createElement("div");
    characterLayer.className = "tile-character";
    
    // Try multiple formats for character (png, gif, jpg)
    const charFormats = ['png', 'gif', 'jpg'];
    const charBasePath = `assets/images/tiles/tile_backgrounds/tile_${tile.position}/character`;
    
    // Create img element for character
    const charImg = document.createElement("img");
    charImg.alt = `Tile ${tile.position + 1}`;
    
    // Try to load character image with fallback formats
    this.loadImageWithFallback(charImg, charBasePath, charFormats, false, tile.position);
    
    characterLayer.appendChild(charImg);
    tileDiv.appendChild(characterLayer);

    // Add position number for debugging (can be removed later)
    // Display as 1-24 for users (internal position is 0-23)
    const positionLabel = document.createElement("span");
    positionLabel.className = "tile-position";
    positionLabel.textContent = tile.position + 1;
    tileDiv.appendChild(positionLabel);

    // Add arrow indicator for move tiles (always pointing right)
    if (tile.type === 'move' && tile.eventData) {
      const arrowIndicator = document.createElement("div");
      arrowIndicator.className = "tile-move-arrow";
      arrowIndicator.innerHTML = '→'; // Standard right arrow with tail
      tileDiv.appendChild(arrowIndicator);
    }

    // Create container for player pieces
    const playerContainer = document.createElement("div");
    playerContainer.className = "player-pieces-container";
    playerContainer.dataset.position = tile.position;
    tileDiv.appendChild(playerContainer);

    return tileDiv;
  }

  /**
   * Load image with fallback to multiple formats
   * @param {HTMLElement} element - Element to apply image to (img or div)
   * @param {string} basePath - Base path without extension
   * @param {Array<string>} formats - Array of formats to try (e.g., ['jpg', 'png', 'gif'])
   * @param {boolean} isBackground - True if setting background-image, false if setting src
   * @param {number} tilePosition - Tile position for logging (optional)
   */
  loadImageWithFallback(element, basePath, formats, isBackground, tilePosition = null) {
    let formatIndex = 0;
    
    const tryNextFormat = () => {
      if (formatIndex >= formats.length) {
        // All formats failed
        if (!isBackground) {
          element.style.display = 'none';
        }
        if (tilePosition !== null) {
          console.log(`ℹ️ No image found for tile ${tilePosition} (tried: ${formats.join(', ')})`);
        }
        return;
      }
      
      const format = formats[formatIndex];
      const fullPath = `${basePath}.${format}`;
      
      if (isBackground) {
        // For background images (div)
        const testImg = new Image();
        testImg.onload = () => {
          element.style.backgroundImage = `url('${fullPath}')`;
          element.style.backgroundSize = 'cover';
          element.style.backgroundPosition = 'center';
          if (tilePosition !== null) {
            console.log(`✅ Background loaded for tile ${tilePosition}: ${format}`);
          }
        };
        testImg.onerror = () => {
          formatIndex++;
          tryNextFormat();
        };
        testImg.src = fullPath;
      } else {
        // For img elements
        element.onload = () => {
          if (tilePosition !== null) {
            console.log(`✅ Character loaded for tile ${tilePosition}: ${format}`);
          }
        };
        element.onerror = () => {
          formatIndex++;
          tryNextFormat();
        };
        element.src = fullPath;
      }
    };
    
    tryNextFormat();
  }

  /**
   * Highlight a specific tile
   */
  highlightTile(position) {
    const tileElement = this.boardElement?.querySelector(
      `[data-position="${position}"]`
    );
    if (tileElement) {
      tileElement.classList.add("tile-highlighted");
    }
  }

  /**
   * Clear all tile highlights
   */
  clearHighlight() {
    const highlightedTiles =
      this.boardElement?.querySelectorAll(".tile-highlighted");
    highlightedTiles?.forEach((tile) => {
      tile.classList.remove("tile-highlighted");
    });
  }

  /**
   * Render player pieces on the board
   */
  renderPlayerPieces(players) {
    // Clear all existing player pieces
    this.clearPlayerPieces();

    // Group players by position for stacking
    const playersByPosition = {};
    players.forEach((player) => {
      if (!playersByPosition[player.position]) {
        playersByPosition[player.position] = [];
      }
      playersByPosition[player.position].push(player);
    });

    // Render player pieces at each position
    Object.keys(playersByPosition).forEach((position) => {
      const playersAtPosition = playersByPosition[position];
      this.renderPlayerPiecesAtPosition(parseInt(position), playersAtPosition);
    });
  }

  /**
   * Render player pieces at a specific position
   */
  renderPlayerPiecesAtPosition(position, players) {
    const container = this.boardElement?.querySelector(
      `.player-pieces-container[data-position="${position}"]`
    );

    if (!container) {
      console.error(
        `Player pieces container not found at position ${position}`
      );
      return;
    }

    // Clear existing pieces in this container
    container.innerHTML = "";

    // Create and add player piece elements
    players.forEach((player) => {
      const piece = this.createPlayerPieceElement(player);
      container.appendChild(piece);
    });
  }

  /**
   * Create a player piece DOM element
   */
  createPlayerPieceElement(player) {
    console.log(`🎨 Creating player piece for Player ${player.id}:`, {
      id: player.id,
      name: player.name,
      color: player.color,
      photo: player.photo,
      hasPhoto: !!player.photo
    });
    
    const piece = document.createElement("div");
    piece.className = `player-piece player-piece-${player.id}`;
    piece.dataset.playerId = player.id;
    piece.style.backgroundColor = player.color;
    piece.title = player.name;

    // Try to load player photo if available
    if (player.photo) {
      console.log(`📸 Player ${player.id} has photo, loading: ${player.photo}`);
      this.loadPlayerPhoto(piece, player.photo, player.color);
    } else {
      console.log(`⚠️ Player ${player.id} has no photo property, using color only`);
    }

    return piece;
  }

  /**
   * Load player photo with fallback to color
   * @param {HTMLElement} piece - Player piece element
   * @param {string} photoPath - Path to player photo
   * @param {string} fallbackColor - Fallback background color
   */
  loadPlayerPhoto(piece, photoPath, fallbackColor) {
    console.log(`🔍 Attempting to load player photo: ${photoPath}`);
    
    const img = new Image();
    
    img.onload = () => {
      // Photo loaded successfully
      piece.style.backgroundImage = `url('${photoPath}')`;
      piece.style.backgroundSize = 'cover';
      piece.style.backgroundPosition = 'center';
      piece.classList.add('has-photo');
      console.log(`✅ Player photo loaded successfully: ${photoPath}`);
      console.log(`   Applied styles:`, {
        backgroundImage: piece.style.backgroundImage,
        backgroundSize: piece.style.backgroundSize,
        backgroundPosition: piece.style.backgroundPosition
      });
    };
    
    img.onerror = (error) => {
      // Photo failed to load, use fallback color
      piece.style.backgroundColor = fallbackColor;
      piece.classList.remove('has-photo');
      console.error(`❌ Player photo failed to load: ${photoPath}`, error);
      console.log(`   Using fallback color: ${fallbackColor}`);
    };
    
    img.src = photoPath;
  }

  /**
   * Clear all player pieces from the board
   */
  clearPlayerPieces() {
    const containers = this.boardElement?.querySelectorAll(
      ".player-pieces-container"
    );
    containers?.forEach((container) => {
      container.innerHTML = "";
    });
  }

  /**
   * Update a single player's piece position
   * @param {Object} player - Player object with current position
   * @param {number} oldPosition - Previous position (for logging/debugging)
   */
  updatePlayerPosition(player, oldPosition) {
    // First, remove ALL instances of this player's piece from the board
    const allPieces = this.boardElement?.querySelectorAll(
      `.player-piece[data-player-id="${player.id}"]`
    );
    allPieces?.forEach((piece) => piece.remove());

    // Then add to new position
    const newContainer = this.boardElement?.querySelector(
      `.player-pieces-container[data-position="${player.position}"]`
    );

    if (newContainer) {
      const piece = this.createPlayerPieceElement(player);
      newContainer.appendChild(piece);
      console.log(
        `Player ${player.id} piece moved from position ${oldPosition} to ${player.position}`
      );
    } else {
      console.error(`Container not found for position ${player.position}`);
    }
  }

  /**
   * Highlight active player's piece
   */
  highlightActivePlayer(playerId) {
    // Remove active class from all pieces
    const allPieces = this.boardElement?.querySelectorAll(".player-piece");
    allPieces?.forEach((piece) => {
      piece.classList.remove("active");
    });

    // Add active class to current player's piece
    const activePiece = this.boardElement?.querySelector(
      `.player-piece[data-player-id="${playerId}"]`
    );
    if (activePiece) {
      activePiece.classList.add("active");
    }
  }

  /**
   * Get player piece element
   */
  getPlayerPieceElement(playerId) {
    return this.boardElement?.querySelector(
      `.player-piece[data-player-id="${playerId}"]`
    );
  }
}

console.log("BoardManager.js loaded");
