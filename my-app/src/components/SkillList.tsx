import type { Skill } from "../types";

interface SkillListProps {
  skills: Skill[];
}

const getColor = (level: string) => {
  if (level === "Beginner") return "gray";
  if (level === "Intermediate") return "orange";
  return "green";
};

const SkillList = ({ skills }: SkillListProps) => {
  return (
    <ul>
      {skills.map(skill => (
        <li key={skill.id} style={{ color: getColor(skill.level) }}>
          {skill.name} - {skill.level}
        </li>
      ))}
    </ul>
  );
};

export default SkillList;