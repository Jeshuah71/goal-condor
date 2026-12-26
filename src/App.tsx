import { useEffect, useState } from "react";
import Condor from "./Condor";


// The shape of a goal. TypeScript warns us if we forget something
type Goal = {
  id: string;
  name: string;
  done: number;     // steps finished
  target: number;  // steps needed
};

// The name of our "drawer " in the browsers storage
const STORAGE_KEY = "goal-condor";

// Reads the saved goals when the app opens
function loadGoals(): Goal[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : []; // nothing saved = empty list
  } catch {
    return [];  // if the saved data is broken, start fresh
  }
}

function App() {
  // "goals" is the current list. "setGoals" changes it and updates the screen
  const [goals, setGoals] = useState<Goal[]>(loadGoals);

  // What the user is typing in the form
  const [newName, setNewName] = useState("");
  const [newTarget, setNewTarget] = useState("12");

  // Every time "goals" changes, save it
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));

  }, [goals]);

  // Ads one step to the goal with this id
  function logStep(id: string) {
    setGoals(
      goals.map((goal) =>
        goal.id === id && goal.done < goal.target
          ? { ...goal, done: goal.done + 1 }
          : goal
      )
    );
  }

  // Adds a new goal to the end of the list
  function addGoal() {
    const name = newName.trim(); //remove extra spaces
    const target = Number(newTarget); // inputs give text, we need a number

    // Stop if the name is empty or the number isn't valid
    if (name === "" || !Number.isInteger(target) || target < 1) return;

    const goal: Goal = { id: crypto.randomUUID(), name, done: 0, target};
    setGoals([...goals, goal]);  // all the old goals, plus the new one
    setNewName("");   // empty the box for the next goal

  }

  // Keeps every goal except the one with this id
  function deleteGoal(id: string) {
    setGoals(goals.filter((goal) => goal.id !== id));
  }

  // All the steps logged, from every goal
  const steps = goals.reduce((sum, goal) => sum + goal.done, 0);

  return (
    <main>
      <h1>My goals for 2027</h1>
      <Condor steps={steps} />

      {goals.length === 0 && <p>Add your first goal to get your egg.</p>}
      <ul>
        {goals.map((goal) => (
          <li key={goal.id}>
            <strong>{goal.name}</strong>
            <progress value={goal.done} max={goal.target} aria-label={goal.name} />
            <span>{goal.done} of {goal.target}</span>
            <button
              onClick={() => logStep(goal.id)}
              disabled={goal.done === goal.target}
            >
              {goal.done === goal.target ? "Finished" : "Log a step"}
            </button>
            <button className="delete" onClick={() => deleteGoal(goal.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      <form
        onSubmit={(event) => {
          event.preventDefault(); // stop the browser from reloading the page
          addGoal();
        }
      }
      >
        <label>
          New goal
          <input
            value={newName}
            onChange={(event) => setNewName(event.target.value)}
            placeholder="Learn 20 songs"
            maxLength={60}
            required
          />
        </label>

        <label>
          Small steps
          <input
            type="number"
            min="1"
            max="365"
            value={newTarget}
            onChange={(event) => setNewTarget(event.target.value)}
            required
          />
        </label>

        <button>Add goal</button>
      </form>
    </main>

  );
}

export default App;
