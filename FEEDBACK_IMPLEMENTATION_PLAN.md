# Admin Feedback - Implementation Plan

## 📋 Requirements Analysis & Solutions

### ✅ EASY FIXES (Text & Styling Changes)

#### 1. 벌칙카드 P4 침묵 아이콘 크기 늘리기
**Current:** Penalty card P4 has silence icon
**Solution:** 
- Find status effect image display in CSS
- Increase `.status-effect-image` size or add specific class for P4
- File: `css/popups.css`
- **Complexity:** Easy ⭐

#### 2. 벌칙카드 P7 텍스트 수정
**Current:** "상대방 스트리머가 금지어를 1개 지정"
**New:** "상대방 스트리머가 금지어를 1개 지정합니다(게임이 끝날때까지 적용)"
**Solution:**
- Update description in CardDeckManager.js penalty_7
- File: `js/CardDeckManager.js`
- **Complexity:** Easy ⭐

#### 3. 벌칙카드 P9 텍스트 수정
**Current:** "5초 안에 특정문장을 거꾸로 말하기에 도전합니다"
**New:** "특정문장을 10초안에 말해야합니다"
**Solution:**
- Update description in CardDeckManager.js penalty_9
- Update time from 5 to 10 in actionData
- File: `js/CardDeckManager.js`
- **Complexity:** Easy ⭐

#### 4. 벌칙카드 P13 텍스트 수정
**Current:** "10초 안에 내가 오늘 아침에 일어나서 여기 오기까지 한 일(매우 빠르게) TMI로 설명해야 합니다"
**New:** "10초 안에 오늘 아침에 일어나서 여기 오기까지 한 일을 TMI로 설명해야 합니다"
**Solution:**
- Update description in CardDeckManager.js penalty_13
- Remove "(매우 빠르게)" and "내가"
- File: `js/CardDeckManager.js`
- **Complexity:** Easy ⭐

#### 5. 미션카드 M3 텍스트 수정
**Current:** "스트리머의 O/X 퀴즈! O/X 손동작으로 정답을 보여주세요!"
**New:** "스트리머의 O/X 퀴즈! 손동작으로 정답을 보여주세요!"
**Solution:**
- Update description in CardDeckManager.js mission_3
- Remove "O/X" from second part
- File: `js/CardDeckManager.js`
- **Complexity:** Easy ⭐

#### 6. 황금카드 G12, G13, G14 이미지 90도 회전
**Current:** Images are rotated 90 degrees (horizontal)
**New:** Rotate left 90 degrees more (total 180 or back to vertical)
**Solution:**
- Check current rotation in CSS (`.card-tarot-image` has `transform: rotate(90deg)`)
- Need to identify G12, G13, G14 specifically and apply different rotation
- May need to add data attributes or classes to identify specific cards
- File: `css/popups.css` or add card-specific styling
- **Complexity:** Medium ⭐⭐

### ⚠️ MEDIUM COMPLEXITY (Logic Changes)

#### 7. 원하는 경품 추가 - (0/3) 텍스트 제거 & 초과 허용
**Current:** Shows "(0/3)" and blocks when max reached
**Solution:**
- Find item choice display code in EventHandler or UIManager
- Remove quantity display text
- Remove max quantity check in `canAddItem()` or make it optional
- Files: `js/EventHandler.js`, `js/CardDeckManager.js`
- **Complexity:** Medium ⭐⭐

#### 8. 경품 관리 - 초과 추가 허용
**Current:** Admin inventory blocks adding beyond max
**Solution:**
- Find AdminInventoryManager add item logic
- Remove or increase max quantity validation
- File: `js/AdminInventoryManager.js`
- **Complexity:** Medium ⭐⭐

#### 12. 단진의 항아리 텍스트 중앙정렬
**Current:** Text not centered in Danjin popup
**Solution:**
- Check `.popup-danjin` and `.danjin-instruction` CSS
- Add `text-align: center` if missing
- File: `css/popups.css`
- **Complexity:** Easy ⭐

#### 13. 이동 타일 1~3칸 랜덤으로 변경
**Current:** Fixed movement (3 forward, 2 backward, etc.)
**Solution:**
- Modify config.js tileTypes.move to use random
- Update EventHandler to generate random steps (1-3)
- Files: `js/config.js`, `js/EventHandler.js`
- **Complexity:** Medium ⭐⭐

### 🔴 COMPLEX (Bug Investigation Required)

#### 9. "Please wait for event to complete" 메시지
**Issue:** Message appears during dice roll
**Investigation Needed:**
- Check `isEventActive` flag in EventHandler
- Check dice roll validation in UIManager
- May be race condition or event not completing properly
- Files: `js/EventHandler.js`, `js/UIManager.js`
- **Complexity:** High ⭐⭐⭐
- **Root Cause:** Need to trace when this message appears

#### 10. 주사위 굴리기 불가능 (Player 2 턴 후)
**Issue:** Dice roll becomes disabled after Player 2's turn (intermittent)
**Investigation Needed:**
- Check turn switching logic in GameStateManager
- Check dice input enable/disable in UIManager
- Check if skip turn or penalty is incorrectly applied
- May be related to bonus dice or skip turn state
- Files: `js/GameStateManager.js`, `js/UIManager.js`, `js/EventHandler.js`
- **Complexity:** High ⭐⭐⭐
- **Root Cause:** Need to reproduce and debug

#### 11. 스킵턴 안내문 - 어드민 패널에 표시
**Current:** Skip turn message shows in center popup
**New:** Show in admin panel instead
**Solution:**
- Find where skip turn message is displayed
- Create admin panel notification area
- Redirect skip turn messages to admin panel
- Files: `js/EventHandler.js`, `js/UIManager.js`, `index.html`, `css/main.css`
- **Complexity:** Medium-High ⭐⭐⭐
- **Consideration:** May need new UI component

## 📊 Implementation Priority

### Phase 1: Quick Wins (1-2 hours)
1. ✅ Text changes (items 2, 3, 4, 5) - CardDeckManager.js
2. ✅ Silence icon size (item 1) - CSS
3. ✅ Danjin text alignment (item 12) - CSS

### Phase 2: Medium Changes (2-3 hours)
4. ⚠️ Remove quantity limits (items 7, 8) - Multiple files
5. ⚠️ Random movement tiles (item 13) - Config + EventHandler
6. ⚠️ Rotate golden card images (item 6) - CSS + card identification

### Phase 3: Bug Investigation (3-5 hours)
7. 🔴 "Please wait" message (item 9) - Debug + Fix
8. 🔴 Dice roll disabled bug (item 10) - Debug + Fix
9. 🔴 Skip turn admin notification (item 11) - New UI component

## 🎯 Recommended Approach

### Option A: Sequential (Safest)
- Complete Phase 1 → Test → Phase 2 → Test → Phase 3
- Pros: Easier to track issues, safer
- Cons: Takes longer

### Option B: Parallel (Faster)
- Do Phase 1 + Phase 2 together
- Phase 3 separately (requires debugging)
- Pros: Faster completion
- Cons: More complex testing

### Option C: Critical First
- Fix bugs (Phase 3) first as they affect gameplay
- Then do enhancements (Phase 1 + 2)
- Pros: Fixes critical issues first
- Cons: Bugs may take time to reproduce

## 🔍 Questions Before Implementation

1. **Item 6 (Golden card rotation):** Do you want G12, G13, G14 rotated differently from other cards, or should ALL golden cards be rotated?

2. **Item 7 & 8 (Quantity limits):** Should there be NO limit at all, or a higher limit (e.g., 999)?

3. **Item 9 & 10 (Bugs):** Can you provide more details on when these occur? (e.g., after specific cards, specific sequence of actions?)

4. **Item 11 (Skip turn notification):** Should this be a permanent notification area in admin panel, or a temporary toast message?

5. **Item 13 (Random movement):** Should it be 1-3 random for ALL move tiles, or keep some fixed and make some random?

## 📝 Testing Plan

After each phase:
1. Test all modified cards
2. Test admin panel functions
3. Test full game flow (start to win)
4. Test edge cases (max laps, inventory limits, etc.)
5. Check console for errors

## 💾 Backup Strategy

Before starting:
1. Create backup of current working version
2. Commit to git (if using version control)
3. Test in development before copying to dist

---

**Ready to proceed?** Please confirm:
- Which approach (A, B, or C)?
- Answers to questions above
- Any additional requirements or clarifications
