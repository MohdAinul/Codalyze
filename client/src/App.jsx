import { useState } from "react";
import Header from "./components/Header";
import CodeEditor from "./components/CodeEditor";
import ResponsePanel from "./components/ResponsePanel";

export default function App() {
  const options = [
    { value: "javascript", label: "JavaScript" },
    { value: "typescript", label: "TypeScript" },
    { value: "python", label: "Python" },
    { value: "java", label: "Java" },
    { value: "cpp", label: "C++" },
    { value: "c", label: "C" },
    { value: "csharp", label: "C#" },
    { value: "go", label: "Go" },
    { value: "rust", label: "Rust" },
    { value: "php", label: "PHP" },
    { value: "ruby", label: "Ruby" },
    { value: "swift", label: "Swift" },
    { value: "kotlin", label: "Kotlin" },
    { value: "dart", label: "Dart" },
    { value: "scala", label: "Scala" },
    { value: "bash", label: "Bash" },
    { value: "sql", label: "SQL" },
    { value: "html", label: "HTML" },
    { value: "css", label: "CSS" },
    { value: "json", label: "JSON" },
  ];

  const [selectedOption, setSelectedOption] = useState(options[0]);
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState("");

  async function reviewCode() {
    if (!code) {
      alert("Please enter code first");
      return;
    }

    setLoading(true);
    setResponse("");

    try {
      const res = await fetch("http://localhost:8000/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language: selectedOption.value,
          code,
        }),
      });

      const data = await res.json();
      setResponse(data.result);
    } catch (err) {
      setResponse("Error analyzing code.");
    }

    setLoading(false);
  }

  return (
    <div className="bg-zinc-950 text-white h-screen flex flex-col">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <CodeEditor
          options={options}
          selectedOption={selectedOption}
          setSelectedOption={setSelectedOption}
          code={code}
          setCode={setCode}
          reviewCode={reviewCode}
        />
        <ResponsePanel loading={loading} response={response} />
      </div>
    </div>
  );
}
