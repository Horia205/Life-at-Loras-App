# Life at Loras

Life at Loras is a campus life web app I made for my Web Development final project (Campus Life Super App). The idea is to have the things students check every day in one place: what events are going on, when the dining hall is open, and what the weather is like before walking to class.

Live site: https://horia205.github.io/Life-at-Loras-App/

## Purpose

As a student at Loras I usually have to check a few different places to find events, dining hours and the weather. This app puts them together in one simple website that works on a laptop or a phone.

## Technologies used

- HTML5 (semantic tags like nav, main, section and footer)
- CSS3 (my own style.css with media queries, in Loras purple and gold)
- Bootstrap 5.3 (navbar, cards, list groups, table, dropdown select)
- JavaScript (fetch, event listeners, setInterval)
- Open-Meteo API for the weather in Dubuque (free, no key needed)
- Nager.Date API for upcoming US holidays (free, no key needed)
- GitHub Pages for hosting

## Features

- **Home page**: links to the other pages and a "Get Weather" button. When you click it, it shows "loading weather..." and then the temperature, sky and wind in Dubuque. If the API doesn't work it shows an error message.
- **Events page**: list of campus events. You can use the dropdown to only see sports, clubs or social events. Under that there's a list of the next US holidays that comes from an API.
- **Dining page**: table with the dining hall hours. At the top it tells you if the dining hall is open right now and which meal it is. It checks again every minute.
- Works on desktop, tablet and phone (the navbar turns into a menu button on small screens).
- Accessibility: headings in order, labels on the dropdown, table caption, aria-live so screen readers hear the weather update, and good color contrast.

## How to use

1. Open the live site link above (or open index.html).
2. Use the navbar to go between Home, Events and Dining.
3. On Home, click "Get Weather".
4. On Events, pick a category from the dropdown.
5. On Dining, look at the top to see if it's open.

## Setup

1. Clone the repo:
   ```
   git clone https://github.com/Horia205/Life-at-Loras-App.git
   ```
2. Open the folder in VS Code.
3. Open index.html in the browser (or use the Live Server extension).

You don't need to install anything or use API keys. You do need internet for Bootstrap and the APIs.

## Deployment

The site is deployed with GitHub Pages:

1. Push the code to the main branch.
2. In the repo go to Settings > Pages.
3. Under Source pick "Deploy from a branch", then branch main and folder / (root).
4. Save and wait a minute. The site will be at https://horia205.github.io/Life-at-Loras-App/

## File structure
```
index.html      home page + weather
events.html     events list, filter, holidays
dining.html     dining hours + open now
css/style.css   my styles and media queries
js/script.js    all the javascript
```

## Feedback I used

- Peer code review: added a loading message for the weather and better error messages.
- Instructor MVP feedback: improved the API part (more weather info and a second API), added more functionality (filter, open now) and made the responsive design better with media queries.

## Future improvements

- Get real events from the Loras calendar instead of typing them in
- Real dining menu for each day
- Campus map with study spots
- Dark mode button
- Save favorite events with localStorage