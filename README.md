Airbnb Clone 🏡

This is a full-stack Airbnb Clone built with Node.js, Express.js, MongoDB, and EJS.
The project allows users to add, update, delete, and view listings, as well as add reviews for each property.

🚀 Features

Listings Management

Add new listings with details (title, description, price, location, etc.)

Update existing listings

Delete listings

View all listings

Reviews System

Add reviews to listings

Display reviews under each listing

EJS Templating

Dynamic rendering of pages using EJS templates

MongoDB Integration

Listings and reviews stored in MongoDB database

🛠️ Tech Stack

Frontend: EJS, HTML, CSS, JavaScript

Backend: Node.js, Express.js

Database: MongoDB (Mongoose for ODM)

📂 Project Structure
Airbnb-Clone/
│── models/           # Mongoose models (Listing, Review)
│── routes/           # Express routes
│── views/            # EJS templates
│── public/           # Static assets (CSS, JS, Images)
│── app.js            # Main application entry
│── package.json      # Dependencies
│── README.md         # Project documentation

⚡ Installation & Setup

Clone the repository:

git clone https://github.com/ak8457417/wanderlust.git
cd airbnb-clone


Install dependencies:

npm install


Setup environment variables (.env file):

MONGO_URI=your_mongodb_connection_string
PORT=3000


Run the server:

npm start


Open in browser:

http://localhost:3000

📌 Future Enhancements

User authentication (login/signup)

Image upload for listings

Search and filter functionality

Booking system

🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

📄 License

This project is open-source and available under the MIT License.