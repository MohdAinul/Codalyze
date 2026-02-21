import Markdown from "react-markdown";
import RingLoader from "react-spinners/RingLoader";

export default function ResponsePanel({ loading, response }) {
  return (
    <div
      className="w-1/2 bg-zinc-950 border-l border-zinc-800 
                    p-8 overflow-y-auto flex flex-col"
    >
      <h2 className="text-xl font-bold text-purple-400 mb-6">
        Analysis Result
      </h2>

      {loading && (
        <div className="flex justify-center items-center h-full">
          <RingLoader color="#9333ea" size={80} />
        </div>
      )}

      {!loading && response && (
        <div
          className="
            prose prose-invert max-w-none
            prose-headings:text-purple-400
            prose-headings:font-semibold
            prose-p:leading-relaxed
            prose-p:my-3
            prose-li:my-1
            prose-li:marker:text-purple-500
            prose-strong:text-white
            prose-code:text-purple-300
            prose-pre:bg-zinc-900
            prose-pre:border
            prose-pre:border-zinc-700
            prose-pre:rounded-lg
            prose-pre:p-4
          "
        >
          <Markdown>{response}</Markdown>
        </div>
      )}

      {!loading && !response && (
        <div className="text-zinc-500 text-sm">
          Your analysis will appear here...
        </div>
      )}
    </div>
  );
}
