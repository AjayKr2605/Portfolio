const Skills = () => {
  const skills = ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "JavaScript"];

  return (
    <div id="skills" className="py-20 bg-gray-900 px-6">
      <h2 className="text-white  font-bold text-center mb-10 text-3xl">Tech Stack</h2>
      <div className="flex flex-wrap justify-center gap-6">
        {skills.map((skill, index) => (
          <div key={index} className="text-white bg-gray-800 px-6 py-3 rounded-lg hover:bg-blue-500 transition">
            {skill}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;