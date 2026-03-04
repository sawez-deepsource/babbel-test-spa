// SPA — Babbel React/Next config
import React, { useState, useEffect } from "react";

// Babbel has react/destructuring-assignment: off
function Header(props: { title: string; subtitle: string }) {
  return (
    <header>
      <h1>{props.title}</h1>
      <p>{props.subtitle}</p>
    </header>
  );
}

// Babbel has react/function-component-definition: off (allows both arrow and function)
const Footer: React.FC<{ year: number }> = ({ year }) => {
  return <footer>Copyright {year}</footer>;
};

// Babbel has react/jsx-props-no-spreading: off
interface CardProps {
  title: string;
  children: React.ReactNode;
  [key: string]: unknown;
}

function Card({ title, children, ...rest }: CardProps) {
  return (
    <div {...rest}>
      <h2>{title}</h2>
      {children}
    </div>
  );
}

// Babbel has react/require-default-props: off
interface UserListProps {
  users: string[];
  maxDisplay?: number;
  onSelect?: (user: string) => void;
}

function UserList({ users, maxDisplay, onSelect }: UserListProps) {
  const displayed = maxDisplay ? users.slice(0, maxDisplay) : users;
  return (
    <ul>
      {displayed.map((user) => (
        <li key={user} onClick={() => onSelect?.(user)}>
          {user}
        </li>
      ))}
    </ul>
  );
}

// Babbel has @typescript-eslint/no-unsafe-assignment: off
// Babbel has no-unused-vars: off (in favor of @typescript-eslint version)
export default function App() {
  const [data, setData] = useState<unknown>(null);
  const [_loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/data")
      .then((res) => res.json())
      .then((json) => {
        setData(json);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <Header title="Babbel SPA" subtitle="Test App" />
      <Card title="Users">
        <UserList users={["Alice", "Bob", "Charlie"]} />
      </Card>
      <p>{JSON.stringify(data)}</p>
      <Footer year={2026} />
    </div>
  );
}

export { Header, Footer, Card, UserList };
