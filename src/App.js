import logo from "./logo.svg";
import "./App.css";
// src/App.js
import { Card, Container } from "react-bootstrap";

// Import components
import Name from "./components Name";
import Price from "./components Price";
import Description from "./components Description";
import Image from "./components Image";

// You can change this value
const firstName = "Alex";

function App() {
  return (
    <Container className="mt-5 text-center">
      {/* Product Card */}
      <Card style={{ width: "22rem" }} className="mx-auto shadow">
        <Card.Body>
          <Image />
          <Card.Title className="mt-3">
            <Name />
          </Card.Title>
          <Price />
          <Description />
        </Card.Body>
      </Card>

      {/* Greeting Message */}
      <div className="mt-4">
        <h5>Hello, {firstName ? firstName : "there!"}</h5>

        {/* Display image only if first name is provided */}
        {firstName && (
          <img
            src="https://via.placeholder.com/100"
            alt="Greeting"
            className="mt-2 rounded-circle"
          />
        )}
      </div>
    </Container>
  );
}

export default App;
