import { CounterProvider } from "./components/counterCompnent.jsx";
import ToDo from "./components/toDo.jsx";
import Profile from "./components/profile.jsx";
import users from "./data/profileData.jsx";
import CounterComponent from "./components/counterCompnent.jsx";

function App() {
  return (
    <article>
      <Profile users={users}></Profile>
      <ToDo></ToDo>
      <CounterProvider>
        <div>
          <h1>React Counter Application</h1>
          <CounterComponent />
        </div>
      </CounterProvider>
    </article>
  );
}

export default App;
