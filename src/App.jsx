import { useState } from "react";

function App() {
  const [isBlue, setIsBlue] = useState(false);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-slate-100 text-slate-900 p-8">
      <div className="max-w-md rounded-2xl bg-white p-8 shadow-lg text-center">
        <h1 className="text-3xl font-bold mb-4 text-purple-600">
          Teste do Tailwind
        </h1>

        <p className="text-lg mb-6">
          Esta é uma frase com uma palavra{" "}
          <span
            className={`font-bold transition-colors duration-300 ${
              isBlue ? "text-blue-600" : "text-red-600"
            }`}
          >
            colorida que tem que mudar de cor
          </span>
          .
        </p>

        <button
          onClick={() => setIsBlue(!isBlue)}
          className="rounded-lg bg-purple-600 px-5 py-3 font-semibold text-white shadow-md transition hover:bg-purple-700 active:scale-95"
        >
          Alterar cor da palavra
        </button>
      </div>
    </main>
  );
}

export default App;
