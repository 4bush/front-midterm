import { useState } from "react";
import MainContent from "../components/MainContent";
import WorkoutCard from "../components/WorkoutCard";
import TimerDisplay from "../components/TimerDisplay";
import ProgressBar from "../components/ProgressBar";
import QuickStartButton from "../components/QuickStartButton";
import WorkoutStats from "../components/WorkoutStats";
import WorkoutForm from "../components/WorkoutForm";

function Home() {
  const [workouts, setWorkouts] = useState([
    { id: 1, title: "Силовая А", duration: 50, difficulty: "Средняя", completed: false },
    { id: 2, title: "HIIT", duration: 30, difficulty: "Высокая", completed: true }
  ]);

  const [search, setSearch] = useState("");

  // Добавление
  const addWorkout = (newWorkout) => {
    setWorkouts([...workouts, newWorkout]);
  };

  // Удаление
  const deleteWorkout = (id) => {
    setWorkouts(workouts.filter(w => w.id !== id));
  };

  // Переключение completed
  const toggleWorkout = (id) => {
    setWorkouts(
      workouts.map(w =>
        w.id === id ? { ...w, completed: !w.completed } : w
      )
    );
  };

  // Фильтр + поиск
  const filteredWorkouts = workouts.filter(w =>
    w.title.toLowerCase().includes(search.toLowerCase())
  );

  // reduce (статистика)
  const totalTime = workouts.reduce((sum, w) => sum + w.duration, 0);

  return (
    <div className="home-page">
      <MainContent />

      <WorkoutForm onAdd={addWorkout} />

      <input
        type="text"
        placeholder="Поиск..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ margin: "20px 0", padding: "10px" }}
      />

      <p><strong>Общее время тренировок:</strong> {totalTime} мин</p>

      <div className="dashboard-grid">
        {filteredWorkouts.length === 0 ? (
          <p>Нет тренировок</p>
        ) : (
          filteredWorkouts.map(w => (
            <WorkoutCard
              key={w.id}
              {...w}
              onDelete={deleteWorkout}
              onToggle={toggleWorkout}
            />
          ))
        )}

        <div className="sidebar-widgets">
          <ProgressBar value={68} max={100} />
          <TimerDisplay initial={90} />
          <WorkoutStats />
        </div>
      </div>

      <div style={{ textAlign: "center", margin: "40px 0" }}>
        <QuickStartButton />
      </div>
    </div>
  );
}

export default Home;