import Editor from "@monaco-editor/react";
import Select from "react-select";

export default function CodeEditor({
  options,
  selectedOption,
  setSelectedOption,
  code,
  setCode,
  reviewCode,
}) {
  return (
    <div className="w-1/2 p-4 flex flex-col gap-4">
      <Select
        value={selectedOption}
        onChange={(e) => setSelectedOption(e)}
        options={options}
        menuPortalTarget={document.body}
        styles={{
          menuPortal: (base) => ({ ...base, zIndex: 9999 }),
        }}
      />

      <button
        onClick={reviewCode}
        className="bg-purple-600 hover:bg-purple-700 transition px-4 py-2 rounded"
      >
        Review Code
      </button>

      <div className="flex-1 border border-zinc-800 rounded overflow-hidden">
        <Editor
          height="100%"
          theme="vs-dark"
          language={selectedOption.value}
          value={code}
          onChange={(value) => setCode(value)}
        />
      </div>
    </div>
  );
}
