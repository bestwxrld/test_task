const { useState } = React

const USERS = [
  {
    id: 1,
    lastName: "Иванов",
    firstName: "Иван",
    middleName: "Иванович",
    email: "ivanov@ivan.ivan",
    phone: "+70000000000",
  },
  {
    id: 2,
    lastName: "Петров",
    firstName: "Петр",
    middleName: "Петрович",
    email: "petrov@petr.petr",
    phone: "+70000000001",
  },
  {
    id: 3,
    lastName: "Сидоров",
    firstName: "Сергей",
    middleName: "Сергеевич",
    email: "sidorov@sidor.sidor",
    phone: "+70000000002",
  },
];

const VIEW_TITLES = {
  list: "отображение списком",
  tiles: "отображение плиткой",
};

function fullName(user) {
  return `${user.lastName} ${user.firstName} ${user.middleName}`.trim();
}

function shortName(user) {
  return `${user.lastName} ${user.firstName}`.trim();
}

function ViewToggle({ value, onChange }) {
  return (
    <div className="toggle">
      <button
        type="button"
        className={value === "list" ? "is-active" : ""}
        onClick={() => onChange("list")}
        aria-pressed={value === "list"}
      >
        список
      </button>
      <span>|</span>
      <button
        type="button"
        className={value === "tiles" ? "is-active" : ""}
        onClick={() => onChange("tiles")}
        aria-pressed={value === "tiles"}
      >
        плитка
      </button>
    </div>
  );
}

function ListView({ users }) {
  return (
    <table className="users-table">
      <tbody>
        {users.map((user) => (
          <tr key={user.id}>
            <td data-label="ФИО">{fullName(user)}</td>
            <td data-label="Email">
              <a href={`mailto:${user.email}`}>{user.email}</a>
            </td>
            <td data-label="Телефон">
              <a href={`tel:${user.phone}`}>{user.phone}</a>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function TilesView({ users }) {
  return (
    <div className="tiles">
      {users.map((user) => (
        <div className="tile-card" key={user.id}>
          <span className="tile-name">{shortName(user)}</span>
          <span className="tile-name">{user.middleName}</span>
          <span className="tile-contact">{user.email}</span>
          <span className="tile-contact">{user.phone}</span>
        </div>
      ))}
    </div>
  );
}

function App() {
  const [view, setView] = useState("list");

  return (
    <main className="page">
      <h1>Тестовое</h1>
      <p>список пользователей с переключением между плиткой/списком</p>

      <h2>{VIEW_TITLES[view]}</h2>
      <ViewToggle value={view} onChange={setView} />
      {view === "list" ? <ListView users={USERS} /> : <TilesView users={USERS} />}
    </main>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);