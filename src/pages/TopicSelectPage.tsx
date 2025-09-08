import { topics } from "../domain/topics";

export default function TopicSelectPage() {
  return (
    <div>
      <h2>Tópicos</h2>
      <ul className="list-group">
        {topics.map((t) => (
          <li key={t.id} className="list-group-item">
            {t.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
