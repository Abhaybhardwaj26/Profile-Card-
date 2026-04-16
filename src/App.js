import React from "react";
import ProfileCard from "./components/ProfileCard";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>User Profile</h1>

      <ProfileCard
        userName="Abhay"
        userAge={22}
        userProfession="Software Developer"
      />
    </div>
  );
}

export default App;
