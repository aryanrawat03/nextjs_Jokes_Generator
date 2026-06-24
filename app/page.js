import Link from "next/link";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-yellow-100 to-orange-100 px-4">
      <h1 className="text-5xl font-bold text-center mb-6">
        😂 Joke Generator
      </h1>

      <p className="text-lg text-gray-700 text-center max-w-2xl mb-8">
        Feeling bored? Generate unlimited random jokes and make your day a
        little more fun.
      </p>

      <Link
        href="/jokes"
        className="bg-black text-white px-8 py-4 rounded-xl text-lg font-semibold hover:scale-105 transition-transform"
      >
        Generate Jokes
      </Link>
    </div>
  );
};

export default Home;