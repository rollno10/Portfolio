import Navbar from "./components/Navbar";
import ProfileImg from "./assets/Photo.jpg";
import Skill from "./components/SkillCard";
import {SingleProject,ProjectStack} from "./components/ProjectStack";
import { useState } from "react";
import Button from "./components/Button";

export default function App(){

  const[expand,setExpand] = useState(null);
  const[stretch,setStretch] = useState(null);

  const projects = [ 
    {
    image: "/complaint_management.png",
    name:"Online Complaint Registration & Management System",
    shortDesc:"MERN stack platform for registering, tracking, and managing complaints with real-time chat functionality.",
    fullDesc:[
      "Designed and developed a full-stack MERN web application for complaint registration, tracking, and resolution.",
      "Implemented role-based access: Users could register and track complaints, while Admins managed complaints and viewed analytics.",
      "Integrated WebSockets (Socket.IO) for real-time complaint updates and instant status changes.",
      "Built an Admin Dashboard with 20+ complaint metrics, providing insights into trends and resolution efficiency.",
      "Optimized MongoDB queries and backend logic, reducing simulated complaint processing time by ~30%."
    ],
    techStack:[
    "React.js",
    "Java",
    "Spring Boot",
    "Mysql"
  ],
  githubLink:"https://github.com/rollno10/complaintRegistration_Management_System.git",
  },

  {
    image: "/contract_obfuscation.png",
    name:"Solidity Cross-Contract Obfuscation Tool",
    shortDesc:"Python CLI tool for Ethereum smart contracts, applying obfuscation techniques to enhance security against reverse engineering.",
    fullDesc:[
      "Developed a Python-based CLI tool to analyze and obfuscate cross-contract interactions in Solidity smart contracts.",
      "Applied proxy patterns and opaque predicate execution flow to obscure contract logic without affecting functionality.",
      "Enhanced code resilience against reverse engineering, reducing readability for external observers by ~40%.",
      "Ensured functional integrity by testing the tool on 50+ real and testnet contracts.",
      "Strengthened expertise in blockchain security, compiler transformations, and automation with Python."
    ],
    techStack:[
    "Python",
    "Solidity",
    "Python Argparse",
    "Ethereum Testnets"
  ],
  githubLink:"https://github.com/rollno10/crossContractObfuscation",
  }
];

 const experience = [

  {
    logo:"shiash.png",
    company_name:'Shiash Info Solutions',
    role:'Intern – Machine Learning',
    duration:'Mar 2024 – May 2024',
    short_desc:'Developed predictive models for energy consumption using ML techniques and delivered insights with data visualization.',
    full_desc:[
      'Built regression models (Linear Regression, Decision Trees) to forecast energy consumption patterns from historical datasets.',
      'Applied data preprocessing techniques (cleaning, normalization, feature selection) to improve model accuracy.',
      'Conducted trend analysis and created visualizations to present prediction outcomes effectively.',
      'Gained hands-on exposure to the full ML pipeline — from raw data to insights.'
    ],
    dest_link:"/ML Intern.pdf"
  },

  {
    logo:'Retech.svg',
    company_name:'Retech Solutions',
    role:'Intern – UI/UX Design',
    duration:'Jul 2024 – Aug 2024',
    short_desc:'Designed user-friendly, responsive interfaces and improved usability through testing and iteration.',
    full_desc:[
      'Created responsive wireframes and interactive prototypes using Figma.',
      'Designed multiple UI layouts, ensuring cross-device consistency and accessibility.',
      'Conducted usability testing sessions to evaluate user flow and identify design improvements.',
      'Delivered design iterations that improved overall user satisfaction and engagement metrics.'
    ]
  }
 ];


  return(
  <div className="bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950">

  <section className="grid grid-cols-[47%_43%_10%] h-screen scroll-mt-20 ">
    
    <div className="flex flex-col pt-5 pb-20 px-24">
      <p className="text-white text-2xl">Harish N</p>
      
      <div className="flex flex-col gap-4 mt-[150px]">
      <p className=" text-sky-300  ">Welcome to my portfolio!</p>
      <p className="text-white font-bold text-5xl">Hello, my name's <span className="text-sky-300">Harish</span></p>
      <p className="text-base text-green-200 ">Aspiring Software Developer with Front-End and Back-End Expertise.</p>
      
      <div className="flex gap-4">
        <div><Button dest_link="/Resume.pdf" content="Download CV"/></div>
        <div><Button buttonType ='Navigate' content="See my work" dest_link="#Projects"/></div>
      </div>

      </div>
    </div>

    <div className="flex flex-col items-center pt-5 pb-20 px-24 gap-24">
      <div>{<Navbar/>}</div>

      <div className="relative flex justify-center items-center">
        <div className="absolute h-[390px] w-[280px] rounded-full border-1 bg-gradient-to-r from-blue-400 to-blue-600 opacity-30 blur-2xl"></div>
        <div className="relative h-[390px] w-[280px] rounded-full border-[1px] border-blue-400 flex items-center justify-center">
          <div className="h-[350px] w-[240px] bg-white rounded-full border-4 border-blue-400 overflow-hidden ">
            <img src={ProfileImg} alt="profile" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

    </div>
  
    <div className="flex flex-col justify-center items-center h-full text-white">
      <div className="transform rotate-90"><p className="text-white font-semibold tracking-widest" >CONNECT ON</p></div>
      <i className="fas fa-arrow-down text-white pt-16 pb-4"></i>
      <a href="https://www.linkedin.com/in/harish-n-b64119276" target="_blank"><i className="fab fa-linkedin"></i></a>
      <a href="https://github.com/rollno10" target="_blank"><i className="fab fa-github"></i></a>
    </div>

  </section>

  {/*About Section */}
  <section id="About" className="relative min-h-screen scroll-mt-[20px]">
    <div className="absolute flex flex-col justify-center border-2 border-blue-400 rounded-[20px] left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 px-20 py-10 h-2/2 w-3/4 gap-7">
      <p className="text-white font-bold text-4xl font-heading">About</p>
      <p className="text-white text-xl font-body">Computer Science graduate with strong Java fundamentals and hands-on experience in full-stack development. Built
an Online Complaint Registration and Management System using the MERN stack, and currently developing a Spring
Boot–React web chat application. Completed internships in Machine Learning, UI/UX and full-stack development,
gaining practical exposure across domains. Eager to learn, adapt, and contribute value in real-world projects</p>
    </div>
  </section>

{/*Skill Section */}

  <section id="Skill" className="min-h-screen scroll-mt-[20px] flex flex-col gap-20 items-center">
  <p className="text-white font-bold text-4xl font-heading mt-10">Skill</p>
  
  <div className=" flex justify-center gap-[30px]">

  < Skill
  skillData={{
    domain_img: "/frontend.png",
    domain_name:"Frontend",
    description:"Building interactive, and visually appealing user interfaces using modern frameworks and web standards.",
    skill_list:[
    {name:"HTML",logo:"/html.png"},
    {name:"CSS",logo:"/css.png"},
    {name:"JavaScript",logo:"/js.png"},
    {name:"React.Js",logo:"/react.png"}
  ]
  }}
  />

  < Skill
    skillData={{
    domain_img:"/backend.png",
    domain_name:"Backend",
    description:"Designing scalable server-side applications and APIs with secure, optimized, and maintainable code.",
    skill_list:[
      {name:"JAVA",logo:"/java.png"},
      {name:"Spring",logo:"/spring.png"},
      {name:"Node.Js",logo:"/node.png"}
    ]}}
  />

  < Skill
    skillData={{domain_img:"/database.png",
    domain_name:"DataBase",
    description:"Managing structured data with efficient querying, modeling, and performance optimization.",
    skill_list:[
      {name:"SQL",logo:"/sql.png"},
      {name:"MySql",logo:"/mysql.png"}
    ]}}
  />

  < Skill
    skillData={{domain_img:"/tools.png",
    domain_name:"Tools",
    description:"Leveraging essential tools for faster development, collaboration, and project management.",
    skill_list:[
      {name:"VS Code",logo:"/vscode.png"},
      {name:"Github",logo:"/github.png"},
      {name:"Maven",logo:"/maven.png"}
    ]}}
  />
  </div>
  </section>

  <section id="Projects" className="relative min-h-screen scroll-mt-[5px]">
  <p className={`absolute left-1/2 top-[50px] text-white font-bold text-4xl font-heading transform -translate-x-1/2 ${expand == null ? "" : "hidden"}`}> Projects</p>
  <div className=" flex justify-center items-center h-screen gap-[30px] ">
      {projects.map((project,index) => (
      <div key={index}>
          {(expand === null) && (<ProjectStack projectData={project} index={index} setExpand={setExpand}/>) }
          {(expand === index) &&  (<SingleProject projectData={project} setExpand={setExpand}/>) }
      </div>
    ))}
  </div>
  </section>

  {/* Experience */}
  <section id="Experience" className="min-h-screen scroll-mt-[5px] flex flex-col gap-4 p-8 items-center ">
    <div><p className="text-white font-bold text-4xl font-heading my-5 ">Internship Experience</p></div>
      <div className=" h-full w-full flex flex-col gap-8 px-10">
      
      {experience.map((exp,i) => 
      (<div
        key={i} onClick={() => setStretch(stretch === i ? null : i )} >
          { stretch === i && (
          <div className="h-[410px] w-full bg-white flex flex-col p-4 gap-4 rounded-[20px] cursor-pointer">
            <div className="grid grid-cols-[10%,90%]">
                <div className={`h-full w-full object-contain p-4 projectCard ${(exp.company_name === "Shiash Info Solutions" ? "bg-black":"bg-white")} `}><img src={exp.logo} alt={exp.company_name} /></div>
                <div className="p-4 flex gap-4 projectCard ml-4"> 
                  <p className="text-[16px] text-gray-900 font-semibold font-body">{exp.company_name} </p>
                  <p className="text-[16px] text-gray-900 font-body">{exp.role}&nbsp;&nbsp;[{exp.duration}]</p>
                </div>
            </div>
            <div className="projectCard">{exp.short_desc}</div>
            <div className="projectCard"><ul className=" list-disc pl-[18px]">
              {exp.full_desc.map((desc) => (
                <li className="mb-3">{desc}</li>
              ))}
            </ul></div>
            <div><Button dest_link = {exp.dest_link} content="Cert."/></div>
        </div>
        )}
        
        { (stretch === null) && (
          <div className="h-[230px] w-full bg-white flex flex-col overflow-hidden rounded-[20px] transform hover:shadow-xl hover:shadow-blue-500 cursor-pointer">
            <div className=" h-full w-full grid grid-cols-[30%,70%]">
                <div className={`h-full w-full object-contain p-4 rounded-r-[20px] ${(exp.company_name === "Shiash Info Solutions" ? "bg-black":"bg-white")}`}><img src={exp.logo} alt={exp.company_name} /></div>
                <div className="p-4 flex flex-col gap-4"> <p className="text-3xl font-bold font-heading">{exp.company_name} </p>
                <p className="text-[18px] text-gray-900 font-semibold font-body">{exp.role}&nbsp;&nbsp;[{exp.duration}]</p>
                <p>{exp.short_desc}</p> 
                <div><Button dest_link = {exp.dest_link} content="Cert."/></div></div>
            </div>
        </div>
        )} 
        { (stretch !== null && stretch !== i) && (
            <div className="h-[50px] w-full bg-white flex rounded-[10px] p-2 gap-4 cursor-pointer">
                <div className={`h-[30px] w-[40px] object-contain rounded-[5px] ${(exp.company_name === "Shiash Info Solutions" ? "bg-black":"bg-white")}`} ><img src={exp.logo} alt={exp.company_name} /></div>
                <p className="font-bold font-heading">{exp.company_name}  &nbsp;&nbsp; <span className="text-gray-900"> {exp.role} &nbsp;&nbsp;  <span className="text-blue-500">[{exp.duration}]</span></span> </p>
        </div>
        )}
      </div>
      ))}

      </div>

    </section>
    </div>
  );
}


