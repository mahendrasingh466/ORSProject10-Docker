# ORSProject-10 UI — Bootstrap 5.3

## Install and run

Open a terminal in this project folder and run:

```bash
npm install
ng serve -o
```

Bootstrap is declared in `package.json` as `^5.3.0`. Its CSS and bundled JavaScript are configured in `angular.json`.

## Where Bootstrap is used

Only a small set of Bootstrap classes has been added:

- `login.component.html`: `container`, `card`, `shadow-sm`, `form-control`, `btn`, `table`, spacing and alignment classes.
- `navbar.component.html`: `container-fluid`, `table`, and `form-select` for the language dropdown.
- `dashboard.component.html`: `container`, `text-center`, `py-5`, `display-6`, and `text-primary`.

Angular routing, component methods, `ngModel`, translation pipes, login/signup functions, and backend API calls have not been changed.

## Explain to the teacher

“I added Bootstrap 5.3 to the Angular project using npm. In `angular.json`, I included Bootstrap CSS in the styles array and Bootstrap bundle JavaScript in the scripts array. I used Bootstrap utility and component classes only for basic UI styling: the login card and inputs/buttons, the navbar language dropdown, and dashboard spacing and heading. Bootstrap is only for frontend presentation; Angular still handles routing, events, data binding, and API calls.”
