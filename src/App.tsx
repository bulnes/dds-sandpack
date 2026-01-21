import { Sandpack } from "@codesandbox/sandpack-react";
import "./App.css";
import ddsFiles from "./dds-files.json";

function App() {
  return (
    <div className="App">
      <header className="header">
        <h1>DDS React - Load Indicator</h1>
        <p>
          Exemplo interativo do componente Load Indicator usando biblioteca
          privada @dds/react
        </p>
      </header>

      <div className="sandpack-container">
        <Sandpack
          template="react"
          theme="dark"
          files={{
            "/App.js": `import { useState } from "react";
import { DDSButton, DDSLoadingIndicator } from "@dds/react";

export default function App() {
  const [isOpened, setOpen] = useState(false);
  
  const showOverlay = () => {
    setOpen(true);
    setTimeout(() => {
      setOpen(false);
    }, 2000);
  };

  return (
    <>
      <DDSButton onClick={showOverlay}>Launch 2-Second Overlay</DDSButton>
      <DDSLoadingIndicator overlay={true} open={isOpened}>
        Label
      </DDSLoadingIndicator>
    </>
  );
}`,
            "/index.js": `import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import "@dds/react/css/dds-components.css";
import "@dds/react/css/dds-reboot.css";
import "@dds/react/css/dds-fonts.css";
import "@dds/react/css/dds-icons.css";
import "@dds/react/css/dds-main.css";
import "@dds/react/css/dds-helpers.css";
import "@dds/react/css/dds-templates.css";

import App from "./App";

const root = createRoot(document.getElementById("root"));
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);`,
            "/styles.css": `body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  margin: 0;
  padding: 20px;
  background-color: #f5f5f5;
}`,
            "/public/index.html": `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Load Indicator Example</title>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`,
            ...ddsFiles,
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
