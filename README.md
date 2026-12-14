# Task Manager (To-Do App)

**Course:** Web Programming — 12th Project (Scenario C)
**Student:** Mariam Abd Elrashed
**Reg. Number:** ___241003885_________

A small interactive task manager built with plain **HTML, CSS and vanilla JavaScript** (no frameworks or libraries).

**Live link:** https://maryamzayan95-spec.github.io/task-manager/

## How to run

1. Download or clone this repository.
2. Open the folder in VS Code.
3. Right-click `index.html` and choose **Open with Live Server**.

> Live Server is needed because the quote of the day loads `quotes.json` with `fetch()`.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure (header, form, filters, task list) |
| `style.css` | Layout, colours (CSS variables), dark theme, responsive design |
| `script.js` | All the logic: tasks, events, saving, filters, drag and drop |
| `quotes.json` | List of quotes used by the quote of the day |

## Features (all 20)

1. **App Layout** – title, input, Add button and empty list, centred with Flexbox
2. **Add Task** – type a task and press Add or Enter; empty text is ignored
3. **Task Objects** – each task is an object `{ id, text, done, priority, date }` stored in an array, drawn by one `render()` function
4. **Mark as Done** – checkbox adds a line through the task
5. **Delete Task** – × button removes a task
6. **Edit Task** – double-click the text, change it, press Enter to save
7. **Save Tasks** – tasks stay after refreshing the page (`localStorage` + JSON)
8. **Task Counter** – shows "X tasks left" (singular when 1)
9. **Filter Tasks** – All / Active / Completed buttons with the selected one highlighted
10. **Clear Completed** – removes all done tasks; disabled when there are none
11. **Priority Levels** – Low / Medium / High, each with its own colour
12. **Due Dates** – pick a date; overdue tasks are shown in red
13. **Search Tasks** – filters the list while typing
14. **Sort Tasks** – by date, priority or name
15. **Drag & Drop Order** – reorder tasks by dragging them
16. **Progress Bar** – percentage of completed tasks
17. **Live Clock & Greeting** – current time and Good morning / afternoon / evening
18. **Quote of the Day** – random quote loaded from `quotes.json` with `fetch`
19. **Dark / Light Theme** – toggle button, choice is remembered
20. **Responsive & Accessible** – works on phone and laptop, buttons have `aria-label`, visible keyboard focus

## Technologies

- HTML5 (semantic tags)
- CSS3 (Flexbox, CSS variables, media queries)
- Vanilla JavaScript (DOM, events, `localStorage`, `fetch`)
