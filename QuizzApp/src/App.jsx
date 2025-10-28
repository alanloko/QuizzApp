import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import './styles.css'
import UserForm from './components/UserForm.jsx'
import Question from './components/Question.jsx'
import Results from './components/Results.jsx'
import Header from './components/Header.jsx'
import { UserContext } from './components/UserContext.jsx'
import { useEffect } from 'react'

function App() {
  const questions = [
    {
      question: "What's your favorite color?",
      options: ["Red 🔴", "Blue 🔵", "Green 🟢", "Yellow 🟡"],
    },
    {
      question: "Choose a preferred environment:",
      options: ["Volcano 🌋", "Ocean 🌊", "Forest 🌳", "Sky ☁️"]
    },
    {
      question: "Pick a hobby:",
      options: ["Cooking 🍳", "Swimming 🏊‍♂️", "Gardening 🌱", "Flying a kite 🪁"]
    },
    {
      question: "Select a season you like the most:",
      options: ["Summer ☀️", "Winter ❄️", "Spring 🌸", "Autumn 🍂"]
    },
  ];
  const keywords = {
    Fire: "fire",
    Water: "water",
    Earth: "earth",
    Air: "air",
  };
  const elements = {
    "Red 🔴": "Fire",
    "Blue 🔵": "Water",
    "Green 🟢": "Earth",
    "Yellow 🟡": "Air",
    // Continue mapping all your possible options to a keyword
    "Volcano 🌋": "Fire",
    "Ocean 🌊": "Water",
    "Forest 🌳": "Earth",
    "Sky ☁️": "Air",
    "Cooking 🍳": "Fire",
    "Swimming 🏊‍♂️": "Water",
    "Gardening 🌱": "Earth",
    "Flying a kite 🪁": "Air",
    "Summer ☀️": "Fire",
    "Winter ❄️": "Water",
    "Spring 🌸": "Earth",
    "Autumn 🍂": "Air",
  };
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [userName, setUserName] = useState('');
  const [element, setElement] = useState('');
  const [artwork, setArtwork] = useState('');

  function handleAnswer(answer) {
    setAnswers([...answers, answer]);
    setCurrentQuestionIndex(currentQuestionIndex + 1);
  };

  function handleUserFormSubmit(name) {
    setUserName(name);
  };

  function determineElement(answers) {
    const counts = {};
    answers.forEach(function (answer) {
      const element = elements[answer];
      counts[element] = (counts[element] || 0) + 1;
    });
    return Object.keys(counts).reduce(function (a, b) {
      return counts[a] > counts[b] ? a : b
    });
  };
  
  async function fetchArtwork(element) {
    try {
      // Use the Met Museum API instead of dog API
      const response = await fetch(`https://collectionapi.metmuseum.org/public/collection/v1/search?hasImages=true&q=${keywords[element]}`);
      const data = await response.json();
      if (data.total > 0) {
        const objectID = data.objectIDs[0];
        const artworkResponse = await fetch(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${objectID}`);
        const artworkData = await artworkResponse.json();
        setArtwork(artworkData);
      }
    } catch (error) {
      console.error("Error fetching artwork:", error);
    }
  }

  useEffect(
    function () {
      if (currentQuestionIndex === questions.length) {
        const selectedElement = determineElement(answers);
        setElement(selectedElement);
        fetchArtwork(keywords[selectedElement]);
      }
    },
    [currentQuestionIndex]
  );
  return (
      <UserContext.Provider value={{ name: userName, setName: setUserName}}>
        <Header />
        <Routes>
          <Route path="/" element={<UserForm onSubmit={handleUserFormSubmit} />} />
          <Route
            path="/quiz"
            element={
              currentQuestionIndex < questions.length ? (
                <Question question={questions[currentQuestionIndex].question} options={questions[currentQuestionIndex].options} onAnswer={handleAnswer} />
              ) : (
                <Results element={element} artwork={artwork} />
              )
            }
          />
        </Routes>
      </UserContext.Provider>

  )
}

export default App
