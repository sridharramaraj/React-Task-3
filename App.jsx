import BounceCards from './BounceCards';
import GhostCursor from './GhostCursor';
import './App.css';

const users = [
  {
    name: "Sridhar",
    email: "sridharramarajpersonal@gmail.com",
    city: "Chennai",
    age: 22,
    phnumber: "123456789"
  },
  {
    name: "Gokul",
    email: "gokulpersonal@gmail.com",
    city: "Bangalore",
    age: 22,
    phnumber: "123456789"
  },
  {
    name: "Akash",
    email: "akash@gmail.com",
    city: "Coimbatore",
    age: 22,
    phnumber: "123456789"
  },
  {
    name: "Dhanush",
    email: "dhanush@gmail.com",
    city: "Madurai",
    age: 23,
    phnumber: "123456789"
  },
  {
    name: "Naveen",
    email: "naveen@gmail.com",
    city: "Salem",
    age: 21,
    phnumber: "123456789"
  }
];

function App() {
  return (
    <div className="app">
      
      {/* 🔥 Background Effect */}
      <GhostCursor />

      {/* 🔥 Content */}
      <div className="content">
        <h1 className="title">User Cards</h1>
        <BounceCards images={users} />
      </div>

    </div>
  );
}

export default App;
