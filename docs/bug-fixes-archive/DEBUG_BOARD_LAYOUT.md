# Board Layout Debug

## Expected Layout (24 tiles on border)

```
Visual Grid (7x7):
[0 ][1 ][2 ][3 ][4 ][5 ][6 ]
[23][  ][  ][  ][  ][  ][7 ]
[22][  ][  ][  ][  ][  ][8 ]
[21][  ][  ][  ][  ][  ][9 ]
[20][  ][  ][  ][  ][  ][10]
[19][  ][  ][  ][  ][  ][11]
[18][17][16][15][14][13][12]
```

## Grid Coordinates to Position Mapping

### Top Row (row 0)
- (0,0) → Position 0
- (0,1) → Position 1
- (0,2) → Position 2
- (0,3) → Position 3
- (0,4) → Position 4
- (0,5) → Position 5
- (0,6) → Position 6

### Right Column (col 6, rows 1-5)
- (1,6) → Position 7
- (2,6) → Position 8
- (3,6) → Position 9
- (4,6) → Position 10
- (5,6) → Position 11

### Bottom Row (row 6, cols 6-0)
- (6,6) → Position 12
- (6,5) → Position 13
- (6,4) → Position 14
- (6,3) → Position 15
- (6,2) → Position 16
- (6,1) → Position 17
- (6,0) → Position 18

### Left Column (col 0, rows 5-1)
- (5,0) → Position 19
- (4,0) → Position 20
- (3,0) → Position 21
- (2,0) → Position 22
- (1,0) → Position 23

## DOM Rendering Order

The board is rendered row by row, left to right:

1. Row 0: Tiles 0, 1, 2, 3, 4, 5, 6
2. Row 1: Tile 23, empty, empty, empty, empty, empty, Tile 7
3. Row 2: Tile 22, empty, empty, empty, empty, empty, Tile 8
4. Row 3: Tile 21, empty, empty, empty, empty, empty, Tile 9
5. Row 4: Tile 20, empty, empty, empty, empty, empty, Tile 10
6. Row 5: Tile 19, empty, empty, empty, empty, empty, Tile 11
7. Row 6: Tiles 18, 17, 16, 15, 14, 13, 12

## Player Movement Path

Starting from position 0, moving clockwise:
0 → 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9 → 10 → 11 → 12 → 13 → 14 → 15 → 16 → 17 → 18 → 19 → 20 → 21 → 22 → 23 → (back to 0)

## Testing

To verify the layout is correct:

1. Open browser console (F12)
2. Roll dice and watch console logs
3. Check: "Player X piece placed at position Y"
4. Verify the visual position matches the number shown on the tile
5. Check that the tile label (small number in corner) matches where the player piece appears

## Common Issues

### Issue: Player appears on wrong tile
**Symptom:** Roll 5, player appears on tile 4 but gets tile 5's event

**Possible Causes:**
1. CSS grid layout issue - tiles rendered in wrong visual order
2. Position label showing wrong number
3. Player piece container has wrong data-position attribute
4. Tile element has wrong data-position attribute

### Debug Steps:
1. Check console: "Player X piece placed at position Y"
2. Inspect tile element where player appears
3. Check tile's `data-position` attribute
4. Check if it matches the position label
5. Check if player piece container's `data-position` matches

## Fix Verification

After fix, test:
- [ ] Roll 1: Player on tile 1 (not tile 0)
- [ ] Roll 2: Player on tile 2 (not tile 1)
- [ ] Roll 5: Player on tile 5 (not tile 4)
- [ ] Roll 6: Player on tile 6 (not tile 5)
- [ ] From tile 20, roll 5: Player on tile 1 (wraps around, not tile 0)
