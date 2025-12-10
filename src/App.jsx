import Header from './Header';
import Footer from './Footer';
import TaskCard from './TaskCard'; // Card ko import kiya

function App() {
  return (
    <div style={{ textAlign: 'center' }}>
      
      {/* 1. Header (Kal wala) */}
      <Header />

      <h1>My Daily Tasks (Day 2)</h1>

      {/* 2. Cards Display karna (Props ke sath) */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        
        {/* Card 1: Project Report */}
        <TaskCard 
          title="Complete Internship Project" 
          status="In Progress" 
          dueDate="10th Dec 2025" 
        />

        {/* Card 2: Market */}
        <TaskCard 
          title="Buy Groceries" 
          status="Pending" 
          dueDate="Today Evening" 
        />

        {/* Card 3: Gym */}
        <TaskCard 
          title="Go to Gym" 
          status="Completed" 
          dueDate="Morning 6 AM" 
        />

         {/* Card 4: Learning */}
         <TaskCard 
          title="Learn React Props" 
          status="Done" 
          dueDate="Right Now" 
        />

      </div>

      {/* 3. Footer (Kal wala) */}
      <Footer />
    </div>
  );
}

export default App;_