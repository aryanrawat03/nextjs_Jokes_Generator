"use client";

import { useEffect, useState } from "react";

const Jokes = () => {
  const URL = "https://official-joke-api.appspot.com/random_joke";

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(0);

  const fetchRandomJoke = async () => {
    setLoading(true);

    try {
      const response = await fetch(URL);
      const jokeData = await response.json();

      setData(jokeData);
      setCount((prev) => prev + 1);
    } catch (error) {
      console.log(error);
    }

    setLoading(false);
  };

  const copyJoke = () => {
    navigator.clipboard.writeText(
      `${data.setup}\n${data.punchline}`
    );

    alert("Joke copied!");
  };

  useEffect(() => {
    fetchRandomJoke();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center p-5">
      <div className="bg-white max-w-2xl w-full rounded-3xl shadow-2xl p-8 hover:scale-[1.02] transition duration-300">
        
        <h1 className="text-4xl font-bold text-center mb-3">
          😂 Joke Generator
        </h1>

        <p className="text-center text-gray-500 mb-6">
          Total Jokes Generated: {count}
        </p>

        {loading ? (
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-black border-t-transparent mx-auto"></div>

            <p className="mt-4 text-gray-500">
              Loading Funny Joke...
            </p>
          </div>
        ) : (
          data && (
            <>
              <div className="flex justify-center mb-4">
                <span className="bg-purple-100 text-purple-700 px-4 py-1 rounded-full text-sm font-semibold">
                  {data.type}
                </span>
              </div>

              <div className="bg-gray-100 rounded-2xl p-6 mb-6">
                <h2 className="text-xl font-semibold mb-4">
                  {data.setup}
                </h2>

                <p className="text-lg text-gray-700">
                  {data.punchline}
                </p>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={fetchRandomJoke}
                  className="flex-1 bg-black text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition"
                >
                  New Joke 🎲
                </button>

                <button
                  onClick={copyJoke}
                  className="flex-1 bg-blue-500 text-white py-3 rounded-xl font-semibold hover:bg-blue-600 transition"
                >
                  Copy 📋
                </button>
              </div>
            </>
          )
        )}
      </div>
    </div>
  );
};

export default Jokes;