# Twiga (study planner)
Partners: utuje-ange12 and Anaise2005

Run: `npm install` then `npm run dev`

## Discussion
**Redux or better state placement?** Faster search comes from making it local state. Redux adds selective subscriptions through useSelector and an action log. Splitting contexts could reduce re-renders too, but would not give the log.

**Was it worth it?** For an app this small it is extra structure. With 5 more developers, slices and the action log make changes easier to follow.

**With a real backend?** Tasks, subjects and sessions would move to React Query. Theme and timer would stay in Redux.
