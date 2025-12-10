import { useState } from 'react'; // 1. React se "useState" mangwaya

function TaskCard(props) {
  // 2. State Variables banaye (Data yaad rakhne ke liye)
  const [status, setStatus] = useState(props.status); // Status change karne ke liye
  const [liked, setLiked] = useState(false); // Like button ke liye

  // Function: Jab "Mark Done" button dabega
  const handleStatusChange = () => {
    if (status === "Pending" || status === "In Progress") {
      setStatus("Completed");
    } else {
      setStatus("Pending");
    }
  };

  return (
    <div style={{ 
      border: '2px solid black', 
      borderRadius: '10px', 
      padding: '20px', 
      margin: '20px', 
      backgroundColor: status === "Completed" ? '#d4edda' : '#f9f9f9', // Completed hone par green color
      width: '300px',
      display: 'inline-block',
      textAlign: 'left'
    }}>
      
      {/* Title */}
      <h3 style={{ color: 'blue', margin: '0' }}>{props.title}</h3>
      <p style={{ fontSize: '12px', color: 'gray' }}>Due: {props.dueDate}</p>

      {/* Status Badge */}
      <div style={{ marginTop: '10px' }}>
        <strong>Status: </strong>
        <span style={{ 
          backgroundColor: status === "Completed" ? 'green' : 'orange', 
          color: 'white',
          padding: '5px 10px', 
          borderRadius: '5px', 
          fontSize: '12px' 
        }}>
          {status}
        </span>
      </div>

      <hr />

      {/* Buttons Area */}
      <div style={{ marginTop: '15px', display: 'flex', justifyContent: 'space-between' }}>
        
        {/* Button 1: Mark as Done */}
        <button 
          onClick={handleStatusChange} 
          style={{ 
            padding: '8px', 
            cursor: 'pointer',
            backgroundColor: 'black',
            color: 'white',
            border: 'none',
            borderRadius: '5px'
          }}
        >
          {status === "Completed" ? "Undo ↩️" : "Mark Done ✅"}
        </button>

        {/* Button 2: Like Button */}
        <button 
          onClick={() => setLiked(!liked)} // Click karne par Like/Unlike hoga
          style={{ 
            fontSize: '20px', 
            background: 'none', 
            border: 'none', 
            cursor: 'pointer' 
          }}
        >
          {liked ? "❤️" : "🤍"}
        </button>

      </div>
    </div>
  );
}

export default TaskCard;
