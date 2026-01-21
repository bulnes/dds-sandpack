import { Sandpack } from "@codesandbox/sandpack-react";
import "./App.css";

function App() {
  return (
    <div className="App">
      <header className="header">
        <h1>Hello World com Sandpack</h1>
        <p>Exemplo interativo de código usando Sandpack do Codesandbox</p>
      </header>

      <div className="sandpack-container">
        <Sandpack
          template="react"
          theme="dark"
          files={{
            "/App.js": {
              code: `export default function App() {
  return (
    <div className="App">
      <h1>Hello World!</h1>
      <p>Este é um exemplo interativo usando Sandpack.</p>
      <p>Edite o código e veja as mudanças em tempo real!</p>
    </div>
  );
}`,
            },
            "/styles.css": {
              code: `.App {
  font-family: sans-serif;
  text-align: center;
  padding: 20px;
}

h1 {
  color: #61dafb;
}

p {
  font-size: 1.2em;
  margin: 10px 0;
}`,
            },
          }}
          options={{
            showNavigator: true,
            showTabs: true,
            showLineNumbers: true,
            editorHeight: "80vh",
          }}
        />
      </div>
    </div>
  );
}

export default App;
