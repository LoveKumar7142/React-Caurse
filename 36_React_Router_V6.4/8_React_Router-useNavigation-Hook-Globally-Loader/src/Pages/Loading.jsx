const Loading = () => {

    console.log("hello bhai i am loading ...");
    const loaderStyle = {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "100vh",
      backgroundColor: "rgba(0, 0, 0, 0.05)",
    };
  
    const spinnerStyle = {
      width: "50px",
      height: "50px",
      border: "5px solid #f3f3f3",
      borderTop: "5px solid #3498db",
      borderRadius: "50%",
      animation: "spin 1s linear infinite",
    };
  
    const textStyle = {
      marginTop: "10px",
      fontSize: "18px",
      fontWeight: "bold",
      color: "#333",
    };
  
    return (
      <div style={loaderStyle}>
        <div style={spinnerStyle}></div>
        <p style={textStyle}>Loading...</p>
  
        {/* Animation keyframes inside a style tag */}
        <style>
          {`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}
        </style>
      </div>
    );
  };
  
  export default Loading;
  