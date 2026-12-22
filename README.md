# School Inventory and Request Management System

A responsive front-end prototype for managing school materials and material or money requests.

## Features

- Role-based login routing for Student, Teacher, and Finance users
- Student dashboard with request summaries and request filtering
- Material and money request form
- Teacher dashboard for reviewing requests
- Finance dashboard and stock overview
- Material and stock management page
- Editable user profile with profile photo upload
- Session-based user information
- Responsive navigation and dashboard layouts

## Pages

| Page | Purpose |
| --- | --- |
| `index.html` | Login page |
| `student.html` | Student dashboard |
| `new-request.html` | Material or money request form |
| `teacher.html` | Teacher request dashboard |
| `finance.html` | Finance and pending-request dashboard |
| `stock.html` | Materials and stock management |
| `profile.html` | User profile settings |

## Technologies

- HTML5
- CSS3
- JavaScript
- Express.js
- Browser Session Storage

## Requirements

- Node.js 18 or newer
- npm
- A modern web browser

## Installation

```bash
git clone https://github.com/hengsokpisey63-maker/school-inventory.git
cd school-inventory
npm install
```

## Run the Project

If a local server is configured:

```bash
npm start
```

Open <http://localhost:3000>.

You can also open `index.html` directly in a modern browser.

## Demo Login

The project does not currently use password verification or a backend account database.

Enter any full name, username, email, and password. The username determines the role:

- Usernames containing `teacher` open the Teacher Dashboard
- Usernames containing `finance` open the Finance Dashboard
- Other usernames open the Student Dashboard

Example usernames:

- `teacher1`
- `finance1`
- `student1`

## Project Structure

```text
.
|-- index.html          # Login page
|-- student.html        # Student dashboard
|-- new-request.html    # Request form
|-- teacher.html        # Teacher dashboard
|-- finance.html        # Finance dashboard
|-- stock.html          # Stock management
|-- profile.html        # Profile page
|-- style.css           # Main styles
|-- assets.css          # Icons and visual assets
|-- script.js           # Server or JavaScript entry
|-- image/
|   `-- image.png       # Login image
`-- package.json
```

## Development Status

This is a front-end prototype. Authentication, persistent data storage, database integration, and live approval or stock updates are not implemented yet. Request and stock data are currently static or managed only in the browser.

## License

Licensed under the ISC License.
