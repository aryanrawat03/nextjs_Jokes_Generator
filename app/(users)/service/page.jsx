const Services = () => {
  const services = [
    {
      title: "Random Joke Generator 😂",
      description:
        "Generate unlimited random jokes instantly with a single click.",
    },
    {
      title: "Fresh Content 🔄",
      description:
        "Get a new joke every time so you never run out of laughs.",
    },
    {
      title: "Fast & Responsive ⚡",
      description:
        "Enjoy a smooth experience on mobile, tablet, and desktop devices.",
    },
    {
      title: "Free to Use 💯",
      description:
        "Access funny jokes anytime without any subscription or payment.",
    },
    {
      title: "Easy Navigation 🧭",
      description:
        "Simple and clean interface that anyone can use effortlessly.",
    },
    {
      title: "Learning Project 🚀",
      description:
        "Built using Next.js, React, and Tailwind CSS for modern web development.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-4">
          Our Services 🎉
        </h1>

        <p className="text-center text-gray-600 mb-12 text-lg">
          Explore the features that make our Joke Generator fun and easy to use.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition"
            >
              <h2 className="text-2xl font-semibold mb-3">
                {service.title}
              </h2>

              <p className="text-gray-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;