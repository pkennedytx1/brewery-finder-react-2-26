# Module 14 — Favorites Feature (Pseudocode Guide)

**Course:** FEB BC 26 · Intro React  
**Module:** 14  
**Project:** Brewery Finder (continued from Module 11, 12 & 13)

---

## Module Overview

In **Module 13**, you built a Brewery Finder with search filters, `useState`, `useEffect`, and component composition.

In **Module 14**, you will extend that same app by adding a **favorites** feature. Users can save breweries they like and see them in a separate list.

For now, favorites live **only in React state** — they disappear when the page refreshes. Saving to `localStorage` or a database is a future lesson.

---

## Prerequisites (from Module 13)

You should already have a working app with:

| File | What it does |
|------|--------------|
| `src/BrewerySearchWrapper.jsx` | Search form, API fetch, filter state |
| `src/BreweryWrapper.jsx` | Loading, empty, and results list |
| `src/BreweryCard.jsx` | Displays one brewery |
| `src/App.jsx` | Renders the search page |

If you are starting Module 14, **copy or continue from your Module 11 project** before following this guide.

---

## Module 14 Learning Goals

By the end of this module, you should understand:

- Why **Context** helps when multiple components need the same data
- How to create a **Provider** and a **custom hook** (`useFavorites`)
- How to share state across components **without prop drilling**
- Where **`useMemo`** can help with performance (and when you can skip it)

---

## New Concepts in Module 14

| Concept | What you'll use it for |
|---------|------------------------|
| `createContext` | Create a shared favorites "channel" |
| `useContext` | Read favorites from that channel |
| Custom hook | Wrap context logic in `useFavorites()` |
| `useMemo` | Cache computed values (optional optimizations) |

---

## Big Picture

**Goal:** Let a user click a button on a brewery card to add or remove it from their favorites list, and show those favorites somewhere on the page.

**Two main pieces:**

1. **Favorites Context** — holds the favorites list and the functions to change it. Any component inside the provider can read or update favorites without passing props through every layer.
2. **UI updates** — buttons on cards, a favorites list section, and wiring it all together.

---

## Module 14 File Plan

| File | What you'll add |
|------|-----------------|
| `src/context/FavoritesContext.jsx` | **New file** — context, provider, and custom hook |
| `src/App.jsx` | Wrap the app in `FavoritesProvider` |
| `src/BreweryCard.jsx` | Favorite / unfavorite button on each card |
| `src/FavoritesList.jsx` | **New file** — shows all saved favorites |
| `src/BrewerySearchWrapper.jsx` | Render the favorites list near search results |

---

## Step 1 — Favorites Context (`src/context/FavoritesContext.jsx`)

### What is context?

Context is like a **shared backpack** for your app. You put data in it once at the top, and any child component can reach in and grab what it needs — without passing props through every component in between.

This is the **core new pattern for Module 14**.

### Pseudocode

```
CREATE a new React Context
  name it something like "FavoritesContext"
  start with an empty default value (we won't use this directly)

CREATE a Provider component called "FavoritesProvider"
  this component wraps part of your app (we'll use it in App.jsx)

  INSIDE FavoritesProvider:

    CREATE state for favorites
      favorites = an empty array to start
      each item in the array is a full brewery object (id, name, city, etc.)

    DEFINE function: addFavorite(brewery)
      IF this brewery id is NOT already in favorites
        ADD brewery to the favorites array
      END IF
      (if it's already there, do nothing)

    DEFINE function: removeFavorite(breweryId)
      KEEP only favorites whose id does NOT match breweryId
      (filter out the one the user wants to remove)

    DEFINE function: toggleFavorite(brewery)
      IF brewery is already a favorite
        CALL removeFavorite with brewery.id
      ELSE
        CALL addFavorite with brewery
      END IF

    DEFINE function: isFavorite(breweryId)
      RETURN true if any favorite has this id
      RETURN false otherwise

    --- useMemo optimization goes HERE (see Step 6) ---
    CREATE a "value" object that bundles everything components need:
      favorites
      addFavorite
      removeFavorite
      toggleFavorite
      isFavorite

    RETURN the Provider
      pass "value" to the Provider
      render children inside the Provider

CREATE a custom hook called "useFavorites"
  READ the context with useContext(FavoritesContext)

  IF context is missing (hook used outside the Provider)
    THROW a helpful error like "useFavorites must be used inside FavoritesProvider"
  END IF

  RETURN the context value (favorites + all the helper functions)
```

### Why a custom hook?

Beginners often forget to wrap the app in the Provider. The custom hook `useFavorites()` gives you one clear place to grab favorites — and one clear error if something is wired wrong.

---

## Step 2 — Wrap the App (`src/App.jsx`)

The Provider must sit **above** any component that needs favorites.

### Pseudocode

```
IMPORT FavoritesProvider from context file
IMPORT BrewerySearchWrapper (already there from Module 11)

FUNCTION App

  RETURN
    WRAP everything in FavoritesProvider

      INSIDE the provider:
        RENDER BrewerySearchWrapper like you do now

    END WRAP

END FUNCTION
```

**Rule of thumb:** Put the Provider as high as needed, but not higher than necessary. Wrapping just `App` is perfect for this project.

---

## Step 3 — Favorite Button on Each Card (`src/BreweryCard.jsx`)

Each brewery card needs a way to add or remove that brewery from favorites.

### Pseudocode

```
IMPORT useFavorites hook from context file

FUNCTION BreweryCard
  RECEIVE brewery as a prop (already there from Module 11)

  CALL useFavorites()
    GET BACK: toggleFavorite, isFavorite

  CREATE a variable: isCurrentlyFavorite
    SET it to isFavorite(brewery.id)

  DEFINE handleFavoriteClick
    CALL toggleFavorite(brewery)

  RETURN
    article with brewery name and details (already there)

    ADD a button
      text = "Add to favorites" IF not currently a favorite
      text = "Remove from favorites" IF currently a favorite
      onClick = handleFavoriteClick
      optional: change button style when favorited (e.g. filled star vs empty star)

END FUNCTION
```

### Data flow when user clicks the button

```
User clicks button on BreweryCard
        ↓
toggleFavorite(brewery) runs in Context
        ↓
favorites state updates
        ↓
Every component using useFavorites() re-renders with new data
        ↓
BreweryCard button text updates
FavoritesList shows or hides that brewery
```

---

## Step 4 — Favorites List Component (`src/FavoritesList.jsx`)

A separate section that only shows saved favorites. This is a **new component for Module 14**.

### Pseudocode

```
IMPORT useFavorites hook
IMPORT BreweryCard (reuse the same card, or a simpler version)

FUNCTION FavoritesList

  CALL useFavorites()
    GET BACK: favorites

  IF favorites array is empty
    RETURN a friendly message
      e.g. "No favorites yet. Search for breweries and click the heart!"
  END IF

  RETURN
    heading: "Your Favorites" and maybe a count like "(3)"

    MAP over favorites array
      FOR EACH brewery in favorites
        RENDER BreweryCard with that brewery
        (use brewery.id as the key)
      END FOR

END FUNCTION
```

### Optional: show favorites count in the heading

```
--- useMemo optimization goes HERE (see Step 6) ---
favoriteCount = length of favorites array
  (or memoize this if you compute something heavier)
```

For a simple `.length`, you usually **don't** need `useMemo` — but it's a good place to mention the idea when the heading does more work.

---

## Step 5 — Show Favorites on the Page (`src/BrewerySearchWrapper.jsx`)

The search page from Module 11 is a natural place to show favorites below the form or beside results.

### Pseudocode

```
IMPORT FavoritesList component

FUNCTION BrewerySearchWrapper
  ... keep all existing Module 11 search logic ...

  RETURN
    search form (already there)
    error message (already there)
    search prompt (already there)
    BreweryWrapper with results (already there)

    ADD FavoritesList
      put it below the search form OR below the results
      pick one spot and stay consistent

END FUNCTION
```

### Layout idea (ASCII)

```
+---------------------------+
|   Search form (filters)   |  ← Module 11
+---------------------------+
|   Your Favorites (list)   |  ← Module 14 (new)
+---------------------------+
|   Search results          |  ← Module 11
+---------------------------+
```

---

## Step 6 — Where to Use `useMemo` (Module 14 Optimizations)

`useMemo` **remembers a computed value** and only recalculates when its dependencies change. Use it when:

- You do work that could be expensive (filtering/sorting a big list)
- You create an object or array that you pass to child components and want to avoid unnecessary re-renders

You do **not** need `useMemo` everywhere. For a small favorites list in a learning app, some of these are **optional** — but they teach good habits for Module 14.

### Place 1 — Context `value` object (`FavoritesContext.jsx`)

**Problem:** Every time the Provider re-renders, a new `value` object is created. That can cause extra re-renders in children even when nothing meaningful changed.

```
INSIDE FavoritesProvider:

  value = useMemo(
    CREATE object containing:
      favorites
      addFavorite
      removeFavorite
      toggleFavorite
      isFavorite

    DEPENDENCIES: [favorites]
    (functions can be wrapped in useCallback too — advanced topic)
  )

  PASS value to Provider
```

**Beginner note:** Start without `useMemo` on the context value. Add it once favorites work and you notice sluggishness or want to learn the pattern.

---

### Place 2 — Sorted favorites list (`FavoritesList.jsx`)

**Problem:** If you sort favorites alphabetically by name on every render, you repeat that work.

```
INSIDE FavoritesList:

  GET favorites from useFavorites()

  sortedFavorites = useMemo(
    COPY favorites array
    SORT by brewery name A → Z
    RETURN sorted copy

    DEPENDENCIES: [favorites]
  )

  MAP over sortedFavorites instead of favorites
```

**When to skip:** If you have 5 favorites, sorting without `useMemo` is totally fine.

---

### Place 3 — Filtered search results that are also favorites (`BreweryWrapper.jsx` or parent)

**Problem:** You might want a toggle like "Show only favorites" that filters `breweryData` against the favorites list.

```
INSIDE component that has both breweryData and favorites:

  showOnlyFavorites = state (true or false)

  displayedBreweries = useMemo(
    IF showOnlyFavorites is false
      RETURN breweryData as-is
    ELSE
      RETURN only breweries from breweryData
        whose id exists in favorites
    END IF

    DEPENDENCIES: [breweryData, favorites, showOnlyFavorites]
  )

  MAP over displayedBreweries when rendering cards
```

This is a **Module 14 stretch goal** — not required for the first version.

---

### Place 4 — `isFavorite` lookup with many favorites (advanced idea)

**Problem:** Calling `favorites.some(...)` for every card on every render is slow when lists grow.

```
INSIDE FavoritesProvider:

  favoriteIds = useMemo(
    CREATE a Set from all favorite ids
    (Sets make "is this id in the list?" very fast)

    DEPENDENCIES: [favorites]
  )

  FUNCTION isFavorite(breweryId)
    RETURN whether favoriteIds has breweryId
  END FUNCTION
```

**Beginner note:** For 10–20 favorites, the simple array check is enough. This pattern matters more at scale.

---

## Step 7 — State Shape (What Gets Stored)

Keep it simple for beginners:

```
favorites state = array of brewery objects

Example after user favorites two breweries:

favorites = [
  { id: "abc-123", name: "Live Oak", city: "Austin", state: "Texas", ... },
  { id: "def-456", name: "Jester King", city: "Austin", state: "Texas", ... }
]
```

**Why store the whole brewery?** So `FavoritesList` can render cards without fetching again.

**How do we avoid duplicates?** In `addFavorite`, check if `brewery.id` already exists before adding.

---

## Step 8 — Module 14 Build Order (Suggested for Class)

Work in this order so each step is testable:

1. Create `FavoritesContext.jsx` with state + `addFavorite` / `removeFavorite` / `toggleFavorite`
2. Wrap `App.jsx` with `FavoritesProvider`
3. Add the button to `BreweryCard.jsx` — click and see state change (React DevTools helps)
4. Create `FavoritesList.jsx` and add it to the page
5. **Optional:** Add `useMemo` in context value and sorted list
6. **Stretch:** "Show only favorites" filter on search results

---

## Module 14 Checklist

Before you move on, you should be able to check off:

- [ ] `FavoritesProvider` wraps the app in `App.jsx`
- [ ] Clicking a favorite button adds/removes a brewery from state
- [ ] `FavoritesList` shows saved breweries
- [ ] Favorites persist while you search (same session)
- [ ] Favorites clear on page refresh (expected for now)
- [ ] You can explain what Context solves that props alone could not

---

## Quick Glossary (Module 14)

| Term | Plain English |
|------|----------------|
| **Context** | Shared data available to many components without prop drilling |
| **Provider** | The component that holds the shared data and wraps your app (or part of it) |
| **useContext** | React hook that reads from a context |
| **Custom hook** | Your own hook (like `useFavorites`) that bundles context logic |
| **useMemo** | Cache a computed result; recalculate only when dependencies change |
| **Prop drilling** | Passing props through many layers of components that don't need them |

---

## What Module 14 Is NOT Covering Yet

- Saving favorites to `localStorage` (page refresh clears them)
- Saving favorites to a backend / database
- User accounts or login

Those can be a follow-up module once context and state feel comfortable.

---

## Module Timeline Reference

| Module | Focus |
|--------|-------|
| **Module 11** | `useState`, `useEffect`, search filters, API fetch, component composition |
| **Module 14** | Context, custom hooks, shared state, `useMemo` optimizations |
