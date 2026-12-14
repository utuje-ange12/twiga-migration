# Audit (measure on the Context version)
- Components highlighted while typing in search: ____
- Commit time typing 10 characters: ____
- Components highlighted per timer tick: ____

## Problems
- One context holds everything, so every consumer re-renders on every change.
- The value object is new on every provider render.
- Date.now() is called inside the reducer, which makes it impure.
- Search is local UI state stored globally.
- The whole state is persisted on every change.
- Context gives no log of which action changed state.
Note: our starter keeps the timer tick in local state, so a tick does not write to storage.

## State classification
| Field | Kind | Global? |
|---|---|---|
| tasks, subjects, sessions | client data | yes |
| theme, user, timer start | app-wide client state | yes |
| search | local UI | no |
| filter | URL | no |
| weekly stats, elapsed time | derived | no |
