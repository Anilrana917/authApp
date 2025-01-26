import React from "react";           

const HomePage = () => {
  return (
    <div style={styles.container}>
      <h1>Welcome to Our Website!</h1>
      <p>Please Register first......if you're already register so please login for dashboard.</p>
    </div>
  );
};

const styles = {
  container: {
    padding: "20px",
    textAlign: "center",
  },
};

export default HomePage;
