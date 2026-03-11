const Hero = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center text-center px-6">
      <h2 className="text-5xl font-bold mb-4">
        Hi, I'm <span className="text-blue-500">Ajay Kumar</span>
      </h2>
      <p className="text-gray-600 max-w-xl mb-6">
        MERN Stack Developer building scalable and modern web applications.
      </p>
      <div className="flex gap-4">
        <a href="#projects" className="bg-blue-500 px-6 py-2 rounded-lg hover:bg-blue-600">
          View Projects
        </a>
        <a href="#contact" className="border border-blue-500 px-6 py-2 rounded-lg hover:bg-blue-500">
          Contact Me
        </a>
      </div>
    </div>
  );
};

export default Hero;