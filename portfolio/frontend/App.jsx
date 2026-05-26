import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [profile, setProfile] = useState({});
  const [projects, setProjects] = useState([]);

  useEffect(() => {

    axios.get("http://localhost:5000/api/profile")
    .then((res) => setProfile(res.data));

    axios.get("http://localhost:5000/api/projects")
    .then((res) => setProjects(res.data));

  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <div className="bg-blue-900 p-6 rounded-2xl shadow-lg">
        <h1 className="text-4xl font-bold text-red-500">
          {profile.name}
        </h1>

        <p className="mt-4 text-lg">
          {profile.bio}
        </p>

        <div className="mt-5">
          <h2 className="text-purple-400 text-2xl mb-2">
            Skills
          </h2>

          <div className="flex gap-3 flex-wrap">
            {profile.skills?.map((skill, index) => (
              <span
                key={index}
                className="bg-purple-700 px-4 py-2 rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-3xl text-blue-400 mb-5">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-5">

          {projects.map((project, index) => (

            <div
              key={index}
              className="bg-gray-900 p-5 rounded-xl border border-red-500"
            >
              <h3 className="text-2xl text-red-400">
                {project.title}
              </h3>

              <p className="mt-3">
                {project.description}
              </p>
            </div>

          ))}

        </div>
      </div>

      <div className="mt-10">
        <a
          href="/cv.pdf"
          download
          className="bg-red-600 px-6 py-3 rounded-xl"
        >
          Download Portfolio CV
        </a>
      </div>

    </div>
  );
}

export default App;