# Audio Implementation Status

## Currently USED Audio Files

These audio files are actively integrated and playing in the game:

| # | File Name | Event/Action | Location in Code |
|---|-----------|--------------|------------------|
| 1 | `run_floor_01.wav` | Movement | Player piece movement |
| 2 | `epic_ui_1st.wav` | Golden Card | Drawing golden cards |
| 3 | `kill_wave_loop.wav` | Penalty | Penalty tile events |
| 4 | `seal_lock_item_03.wav` | Pot Shuffle | Danjin pot shuffling animation |
| 5 | `system_ui_danjin_gamble_jar_shatter.wav` | Pot Break | Breaking selected pot |
| 6 | `system_ui_danjin_gamble_jar_result_1st.wav` | Pot Big Win | 1st place result (관객 20명 추첨) |
| 7 | `system_ui_danjin_gamble_jar_result_2nd.wav` | Pot Mid Win | 2nd place result (황금 카드) |
| 8 | `system_ui_danjin_gamble_jar_result_3rd.wav` | Pot Penalty | 3rd place result (벌칙) |
| 9 | `massteleport_cast.wav` | Teleport | Reset tile teleportation |
| 10 | `phase_shift.wav` | Abyss | Abyss tile phase shift |

## Available but NOT USED Audio Files

These files are in the project but not yet implemented in gameplay:

| # | File Name | Defined As | Method Available | Suggested Use |
|---|-----------|------------|------------------|---------------|
| 1 | `coin_in.wav` | `coinRevival` | `playCoinRevivalSound()` | Undo/Reset actions |
| 2 | `levUp.wav` | `levelUp` | `playLevelUpSound()` | Lap completion |
| 3 | `strengthen_success_new.wav` | `enhance` | `playEnhanceSound()` | Golden card rewards |
| 4 | `wz_phase_shift.wav` | - | - | Alternative phase shift sound |
| 5 | `hoop_shield.wav` | - | - | Immunity activation |
| 6 | `coin_bound.wav` | - | - | Dice roll sound |

## Missing Audio Files

These are referenced in code but files don't exist yet:

| File Path | Purpose | Priority |
|-----------|---------|----------|
| `assets/audio/music/clear-bgm.mp3` | Victory/Win screen music | Medium |

## Potential Future Implementations

### High Priority
- **Dice Roll Sound**: Use `coin_bound.wav` when player rolls dice
- **Lap Completion**: Use `levUp.wav` when player completes a lap
- **Immunity Activation**: Use `hoop_shield.wav` when penalty immunity is granted

### Medium Priority
- **Golden Card Rewards**: Use `strengthen_success_new.wav` for special rewards
- **Undo/Reset Actions**: Use `coin_in.wav` for undo button
- **Mission Card**: Add specific sound for mission tiles (currently no sound)
- **Move Tiles**: Add sound for move forward/backward tiles

### Low Priority
- **Background Music**: Add gameplay BGM (looping)
- **Victory Fanfare**: Add short victory jingle before BGM
- **Alternative Sounds**: Use `wz_phase_shift.wav` as variant

## Implementation Notes

### To Add a New Sound:

1. **Add to config.js** (AUDIO_CONFIG.sfx):
```javascript
newSound: 'assets/audio/folder/filename.wav'
```

2. **Add method to AudioManager.js**:
```javascript
playNewSound() {
  this.playSound('newSound');
}
```

3. **Call in appropriate event** (EventHandler.js, UIManager.js, etc.):
```javascript
if (this.audioManager) {
  this.audioManager.playNewSound();
}
```

4. **Copy files to dist folder**:
```powershell
Copy-Item -Path "js/config.js" -Destination "dist/js/config.js" -Force
Copy-Item -Path "js/AudioManager.js" -Destination "dist/js/AudioManager.js" -Force
```

## Audio File Locations

```
assets/audio/
├── 강화성공/
│   └── strengthen_success_new.wav
├── 결투장 달빛주점 캐릭터 달리기/
│   └── run_floor_01.wav
├── 매스텔레포트 시전사운드/
│   └── massteleport_cast.wav
├── 봉인된자물쇠_이달의 아이템/
│   └── seal_lock_item_03.wav
├── 살의의 파동 시전사운드/
│   ├── hoop_shield.wav
│   └── kill_wave_loop.wav
├── 에픽빔/
│   └── epic_ui_1st.wav
├── 위상변화 시전사운드/
│   ├── phase_shift.wav
│   └── wz_phase_shift.wav
├── 코인부활사운드/
│   ├── coin_bound.wav
│   ├── coin_in.wav
│   └── levUp.wav
├── 항아리개봉/
│   └── system_ui_danjin_gamble_jar_shatter.wav
├── 항아리결과/
│   ├── system_ui_danjin_gamble_jar_result_1st.wav
│   ├── system_ui_danjin_gamble_jar_result_2nd.wav
│   └── system_ui_danjin_gamble_jar_result_3rd.wav
└── music/
    └── (clear-bgm.mp3 - not yet provided)
```

---

**Last Updated**: 2024
**Status**: 10 sounds active, 6 sounds ready for implementation
