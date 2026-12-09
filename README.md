NAME: Life at Loras

This is a campus life web app I made for my Web Development final project (Campus Life Super App). It’s all the things a student would want to check on a daily basis…what’s going on, what time is the dining hall open and what is the weather like before heading to class?

Live site: https://horia205.github.io/Life-at-Loras-App/

WHAT IT DOES

As a student at Loras I had to go to a couple of different places to find out about events, the dining hours and the weather. So I made an app that puts it all in one simple site (works on both a laptop and a phone).

TECH USED

- HTML5 (nav, main, section, footer etc.)
- CSS3 (my own style.css and media queries – in Loras’ colors purple and gold)
- Bootstrap 5.3 (navbar, card, list group, table, dropdown select)
- JavaScript (fetch, event listener, setInterval)
- Open-Meteo API (for the weather in Dubuque – free and doesn’t need a key)
- Nager.Date API (for the US holidays – free and doesn’t need a key)
- Github pages

FEATURES

- **Home** page has links to the other pages and a 'Get Weather' button. Once clicked it says 'Loading weather...' and then shows the temperature, sky and wind for dubuque. If the api doesn’t work, it will show an error message.

- **Events** page is a list of all the campus events. You can choose to see only sports, clubs or social events via the drop down. Below that is a list of the next US holidays (from an API).

- **Dining** page has a table showing the times for the dining halls. At the top it tells you if the hall is open and what time it is. It checks this every minute.

- Works on desktop, tablets and phones (navbar changes to a menu button on smaller screens).

- Accessible: headings in order, label on the dropdown, table caption, aria-live so the weather update is heard by the screen reader and good colour contrast.

HOW TO USE

1. Go to the live site link above (or open index.html)
2. Use the nav bar to move between Home, Events and Dining
3. On the home page click on 'Get Weather’
4. On the Events page
5. On Dining, look at the top to see if it's open

SETUP

1. Clone the repo:
   ```
   git clone https://github.com/Horia205/Life-at-Loras-App.git
   ```
2. Open the folder in VS Code.
3. Open index.html in the browser (or use the Live Server extension).

You don't need to install anything or use API keys. You do need internet for Bootstrap and the APIs.

DEPLOYMENT

The site is deployed with GitHub Pages:

1. Push the code to the main branch.
2. In the repo go to Settings > Pages.
3. Under Source pick "Deploy from a branch", then branch main and folder / (root).
4. Save and wait a minute. The site will be at https://horia205.github.io/Life-at-Loras-App/

FILE STRUCTURE
```
index.html      home page + weather
events.html     events list, filter, holidays
dining.html     dining hours + open now
css/style.css   my styles and media queries
js/script.js    all the javascript
```

FEEDBACK I USED

- Peer code review: added a loading message for the weather and better error messages.
- Instructor MVP feedback: improved the API part (more weather info and a second API), added more functionality (filter, open now) and made the responsive design better with media queries.

FUTURE IMPROVEMENTS

- Get real events from the Loras calendar instead of typing them in
- Real dining menu for each day
- Campus map with study spots
- Dark mode button
- Save favorite events with localStorage

