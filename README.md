# 📝 Full Stack Notes App

A simple **Full Stack Notes Application** where users can create, view, and delete notes.
The application is built using **Node.js**, **Express**, and **MongoDB** with a simple frontend using **HTML, CSS, and JavaScript**.

---

## 🚀 Features

* Add new notes
* View all saved notes
* Delete notes
* Notes stored in a database
* Simple and responsive UI
* REST API based backend

---

## 🛠 Tech Stack

**Frontend**

* HTML
* CSS
* JavaScript

**Backend**

* Node.js
* Express.js

**Database**

* MongoDB

---

## 📂 Project Structure

```
notes-app
│
├── models
│   └── Note.js
│
├── public
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server.js
├── package.json
└── README.md
```

---

## ⚙️ Installation

1. Clone the repository

```
git clone https://github.com/YOUR_USERNAME/notes-app.git
```

2. Navigate to the project folder

```
cd notes-app
```

3. Install dependencies

```
npm install
```

---

## 🗄 Database Setup

Make sure **MongoDB** is installed and running locally.

Default connection used:

```
mongodb://127.0.0.1:27017/notesDB
```

You can view the database using **MongoDB Compass**.

---

## ▶️ Run the Application

Start the server:

```
node server.js
```

Open the application in your browser:

```
http://localhost:3000
```

---

## 📡 API Endpoints

### Get all notes

```
GET /notes
```

### Add a new note

```
POST /notes
```

### Delete a note

```
DELETE /notes/:id
```

---

## 📸 Screenshots

Add screenshots of your application here to showcase the UI.

Example:

```
/screenshots/homepage.png
```

---

## 📌 Future Improvements

* Edit notes feature
* User authentication
* Search functionality
* Dark mode
* Deploy application online

---

## 👨‍💻 Author

Mrunmai Kondpalle

---

## ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub!
