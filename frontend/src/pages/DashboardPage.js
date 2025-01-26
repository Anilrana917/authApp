import React from "react";           

const DashboardPage = () => {
  return (
    <div style={styles.container}>
      <h1>Welcome to the Dashboard!</h1>
      <p>This is where the user dashboard information will be displayed.</p>
    </div>
  );
};

const styles = {
  container: {
    padding: "20px",
    textAlign: "center",
  },
};

export default DashboardPage;
