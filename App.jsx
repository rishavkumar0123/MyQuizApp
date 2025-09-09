import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Components/Home";
import QuizPage from "./Components/QuizPage";
import UserContext from "./UserContext";
import Header from "./Components/Header";
import { useState } from "react";
import Profile from "./Components/Profile";

function App() {
  const [userProfile, setUserProfile] = useState({
    userName: "",
    userScore: 0,
  });

  return (
    <UserContext.Provider value={{ userProfile, setUserProfile }}>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quizPage" element={<QuizPage />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </BrowserRouter>
    </UserContext.Provider>
  );
}

export default App;