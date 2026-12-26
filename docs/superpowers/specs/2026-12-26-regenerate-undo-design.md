# Safe Regenerate

**Why:** one stray tap on Regenerate (or a day button) replaced the planned workout for good.

**Approaches:** menu plus Undo (picked: a choice of what to replace, and a way back); tap again plus Undo (less to build, no choice); tap again only (a double tap still loses the workout).

**Behaviour**
- Regenerate opens a menu: Replace everything, Keep my changes, Cancel. Nothing changes until a choice is made.
- Keep my changes shows only if an exercise was added or swapped in. Those stay; the rest are picked again.
- Undo appears on Today after a regenerate or day switch and restores the exact previous workout. It steps back up to 10 times and survives closing the app.
- Undo goes away when the workout starts, is edited, or is rebuilt by a settings change.
- Day buttons stay one tap. Tapping the current day does nothing.

**How:** `plan.undo` holds the earlier plans, so any freshly generated plan starts without one and the alpha syncs it with the plan. Added or swapped items carry `mine`. Changing units converts the earlier plans too.
