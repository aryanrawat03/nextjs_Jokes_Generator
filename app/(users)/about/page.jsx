const About = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="max-w-3xl bg-white shadow-lg rounded-2xl p-8">
        <h1 className="text-4xl font-bold text-center mb-6">
          About Joke Generator 😂
        </h1>

        <p className="text-gray-700 text-lg mb-4">
          Welcome to Joke Generator! This website is designed to bring a smile
          to your face by providing random jokes from different categories.
        </p>

        <p className="text-gray-700 text-lg mb-4">
          Whether you're feeling bored, taking a break from work, or just want
          to laugh, our joke generator can instantly provide a fresh joke with
          a single click.
        </p>

        <p className="text-gray-700 text-lg mb-4">
          This project is built using:
        </p>

        <ul className="list-disc list-inside text-gray-700 mb-6">
          <li>Next.js</li>
          <li>React.js</li>
          <li>Tailwind CSS</li>
          <li>Joke API</li>
        </ul>

        <p className="text-gray-700 text-lg">
          Our goal is simple: make people laugh and help developers learn modern
          web development through fun projects.
        </p>
      </div>
    </div>
  );
};

export default About;