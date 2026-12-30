import { skillGroups } from '@/data/skills';
export default function Skills() {
  return (
    <div className="skills">
      <h3>Technical toolkit</h3>
      {skillGroups.map((group) => (
        <div key={group.title}>
          <small>{group.title}</small>
          <ul>
            {group.skills.map(({ name, icon: Icon }) => (
              <li key={name}>
                <Icon />
                {name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
