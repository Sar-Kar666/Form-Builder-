import { useState } from "react";

export function Form() {
  const [showSubtitle, setShowSubtitle] = useState(false);
  const [showQuestionBox, setShowQuestionBox] = useState(false);
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [question, setQuestion] = useState("");

  return (
    <div className="h-screen w-full flex justify-center items-center bg-gray-100">
      <div className="bg-white min-h-[60vh] w-[50vw] rounded-2xl shadow-lg p-10 flex flex-col gap-4">
        {/* --- Title Input --- */}
        <input
          id="title"
          placeholder="Untitled Project"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (!showSubtitle) setShowSubtitle(true);
          }}
          onClick={() => setShowSubtitle(true)}
          className="text-3xl font-semibold focus:outline-none border-b border-transparent focus:border-gray-300 transition-all duration-200"
        />

        {/* --- Subtitle Input --- */}
        {showSubtitle && (
          <input
            id="subtitle"
            placeholder="Add a description..."
            value={subtitle}
            onChange={(e) => {
              setSubtitle(e.target.value);
              if (!showQuestionBox) setShowQuestionBox(true);
            }}
            className="text-lg text-gray-600 focus:outline-none border-b border-transparent focus:border-gray-200 transition-all duration-200"
          />
        )}

        {/* --- Question Builder Box --- */}
        {showQuestionBox && (
          <div className="mt-6 p-5 border border-gray-300 rounded-xl shadow-sm bg-gray-50">
            <label htmlFor="question" className="text-gray-700 font-medium">
              Question 1
            </label>
            <input
              id="question"
              placeholder="Enter your question here..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="w-full mt-2 p-2 border-b border-gray-300 focus:border-blue-500 focus:outline-none text-lg bg-transparent"
            />

            {/* Optionally, a button to add more questions later */}
            <button
              className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all"
              onClick={() => alert("Next step: Add more question logic!")}
            >
              + Add another question
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
