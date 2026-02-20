import UserCard from "./components/UserCard";
import SkillList from "./components/SkillList";
import type { User, Skill } from "./types";

const user: User = {
  name: "Ulzhan",
  email: "ulzhan@mail.com",
  age: 18
};

const skills: Skill[] = [
  { id: 1, name: "React", level: "Intermediate" },
  { id: 2, name: "TypeScript", level: "Beginner" },
  { id: 3, name: "Node.js", level: "Expert" }
];

function App() {
  return (
    <>
      <UserCard user={user}>
        <p>Status: Student</p>
      </UserCard>

      <SkillList skills={skills} />
    </>
  );
}

export default App;