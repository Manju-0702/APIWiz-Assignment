import React, { useState } from "react";
import Tree from "./components/Tree";
import "./App.css";

function App() {
  const [jsonText, setJsonText] = useState("");
  const [data, setData] = useState(null);
  const [search, setSearch] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [dark, setDark] = useState(false);
  const [message, setMessage] = useState("");

  function handleGenerate() {
    try {
      const parsed = JSON.parse(jsonText);
      setData(parsed);
      setMessage("");
    } catch (err) {
      setMessage("Invalid JSON format");
    }
  }

  function handleSearch() {
    setSearch(searchValue.trim());
  }

  function handleReset() {
    setJsonText("");
    setData(null);
    setSearch("");
    setSearchValue("");
    setMessage("");
  }

  function toggleTheme() {
    setDark(!dark);
    document.body.style.background = dark ? "#fff" : "#1e1e1e";
    document.body.style.color = dark ? "#000" : "#fff";
  }

  return (
    <div className={dark ? "dark-mode" : "light-mode"}>
      <h2 style={{ textAlign: "center", marginTop: 20 }}>JSON Tree Visualizer</h2>

      <div style={{ display: "flex", justifyContent: "center", marginTop: 20 }}>
        <textarea
          value={jsonText}
          onChange={(e) => setJsonText(e.target.value)}
          placeholder="Paste or type JSON data here"
          className="json-box"
        ></textarea>
      </div>

      <div className="btn-row">
        <button onClick={handleGenerate}>Generate Tree</button>
        <input
          type="text"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          placeholder="Search (e.g. $.user.name)"
          className="search-input"
        />
        <button onClick={handleSearch}>Search</button>
        <button onClick={handleReset}>Reset</button>
        <button onClick={toggleTheme}>{dark ? "Light Mode" : "Dark Mode"}</button>
      </div>

      {message && <p style={{ textAlign: "center", color: "red" }}>{message}</p>}

      <div className="tree-section">
        <Tree data={data} search={search} dark={dark} setMessage={setMessage} />
      </div>
    </div>
  );
}

export default App;
