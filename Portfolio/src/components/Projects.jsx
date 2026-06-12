const Projects = () => {
  const projects = [
    {
      title: "Age-Calculator",
      desc: "An age calculator built with HTML, CSS, and JavaScript that calculates a user’s exact age based on their date of birth and displays the result instantly.",
      link: "https://github.com/AjayKr2605/AgeCalculator",
    },
    {
      title: "To-Do List",
      desc: "A simple to-do list application built with HTML, CSS, and JavaScript that allows users to add, delete, and manage daily tasks efficiently.",
      link: "https://github.com/AjayKr2605/ToDO-List",
    },
    {
      title: "Uber Clone",
      desc: "A ride-booking web application inspired by Uber, built using modern web technologies to simulate real-time ride requests, driver matching, and location-based services..",
    },
    {
      title: "Learning Management System",
      desc: "A web-based learning management system that enables users  to access courses, track progress, and manage educational content efficiently.",
    },
  ];

  return (
    <div id="projects" className="py-20 px-6 max-w-6xl mx-auto"> 
      <h2 className="text-3xl font-bold text-center mb-10">Projects </h2>
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, index) =>(
          <a
            key={index}
            href={project.link}
            className="block bg-gray-900  p-6 rounded-xl shadow-lg hover:scale-105 t ransition"
          >
            <h3 className="text-xl font-bold mb-2 text-blue-500">
              {project.title}
            </h3>
            <p className="text-gray-400">{project.desc}</p>
          </a>
        ))}
      </div>
    </div>
  );
};

export default Projects;