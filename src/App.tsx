import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import Condor from "./Condor";
import { supabase } from "./supabase";   // replaces import "./supabase"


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

  // The signed-in person, or null if nobody is signed in
  const [user, setUser] = useState<User | null>(null);

  const [loadedFor, setLoadedFor] = useState<string | null>(null); // Whose goals are loaded
  const [status, setStatus] = useState("");

  const userId = user?.id;
  const loading = user !== null && loadedFor !== user.id;
  // Supabase calls this when the app opens and on every sing in or out
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      if (event === "SIGNED_OUT") {
        // Clear the screen, so the next person doesn't see these goals
        setGoals([]);
        setLoadedFor(null);
        setStatus("");
      }
    });
    return () => data.subscription.unsubscribe(); // stop listening

  }, []); // [] set this up only once

  // When someone signs in, get their goals from Supabase
  useEffect(() => {
    if (!userId) return;
    let cancelled = false;

    async function loadOnline(id: string) {
      const { data, error } = await supabase
        .from("saves")
        .select("goals")
        .eq("user_id", id)
        .maybeSingle();   // one row, or nothing the first time

      if (cancelled) return;
      if (error) {
        setStatus("Couldn't load your goals. Refresh to try again.");
        return;
      }

      // Keep the online goals, plus any made before signing in
      const online: Goal[] = data?.goals ?? [];
      const guest = loadGoals().filter((g) => !online.some((o) => o.id === g.id));
      setGoals([...online, ...guest]);
      setLoadedFor(id);
    }

    loadOnline(userId);
    return () => { cancelled = true; };
  }, [userId]);

  // Save every change
  useEffect(() => {
    // Not signed in: save in this browser, like before
    if (!userId) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
      return;
    }
    if (loadedFor !== userId) return;   // never save before loading!

    // Wait half a second, so 5 quick clicks become 1 save
    const timer = setTimeout(async () => {
      const { error } = await supabase.from("saves").upsert({
        user_id: userId,
        goals,
        updated_at: new Date().toISOString(),
      });
      if (error) {
        setStatus("Couldn't save. Check your connection.");
        return;
      }
      localStorage.removeItem(STORAGE_KEY);   // the online copy is the real one now
      setStatus("Saved online");
    }, 500);

    return () => clearTimeout(timer);
  }, [goals, userId, loadedFor]);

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

  async function signIn() {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin },   // come back here
    });
    if (error) alert(error.message);
  }
  return (
    <main>
      <h1>My goals for 2027</h1>
      <Condor steps={steps} />

      <div className="account">
        {user ? (
          <>
            <p>Signed in as {user.email}</p>
            <button onClick={() => supabase.auth.signOut()}>Sign out</button>
            <p>{loading && !status ? "Loading your condor..." : status}</p>
          </>
        ) : (
          <>
            <button onClick={signIn}>Save my condor with Google</button>
            <p>Google will show a supabase.co address. That's where your goals are saved.</p>
          </>
        )}
      </div>

      {!loading && (
        <>
          {goals.length === 0 && <p>Add your first goal, then log a step to hatch your egg.</p>}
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
        </>
      )}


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
    <p><a href="/privacy.html">Privacy</a> · <a href="/terms.html">Terms</a></p>
    </main>

  );
}

export default App;
