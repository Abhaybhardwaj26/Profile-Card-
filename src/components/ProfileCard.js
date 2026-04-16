import React from "react";

function ProfileCard({ userName, userAge, userProfession }) {
  return (
    <div style={styles.card}>
      <h2 style={styles.name}>{userName}</h2>
      <p><strong>Age:</strong> {userAge}</p>
      <p><strong>Profession:</strong> {userProfession}</p>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ccc",
    padding: "20px",
    width: "300px",
    margin: "20px auto",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    textAlign: "center"
  },
  name: {
    color: "#333"
  }
};

export default ProfileCard;


