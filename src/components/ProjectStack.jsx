import Button from "./Button";

export function ProjectStack({projectData,index,setExpand}){

    const handleScrollAndExpand = (id,index) => {
        setExpand(index);

        const element = document.getElementById(id);
        if(element){
            element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };
    return(
        <div>
            {/*card stack*/}
            <div onClick={() => handleScrollAndExpand("Projects", index)} className="relative group flex flex-col group h-[350px] w-[250px] rounded-[20px] border-4  gap-4 transform transition-all duration-200 ease-in-out hover:shadow-xl hover:scale-105 hover:shadow-blue-300 cursor-pointer">
                <div className="h-full w-full rounded-[15px]  bg-white">
                    <img src={projectData.image} alt={projectData.name} className= "h-full w-full object-contain"/>
                </div>
            </div>
        </div>
    );
}
{/*individual project*/}
export function SingleProject({projectData,setExpand}){
    return(
        <div>
            <div  className="h-[600px] w-[1150px] grid grid-cols-[30%,70%] rounded-[20px] transform transition-all duration-200 ease-in-out ">
                <div>
                    <img src={projectData.image} alt={projectData.name} className="h-full w-full bg-white object-contain rounded-l-[15px]"/>
                </div>

                <div className="h-full w-full bg-white rounded-r-[20px]">
                    <div className="p-4 flex flex-col gap-4">
                        <p className="font-bold text-2xl projectCard">{projectData.name}</p>
                        <p className="text-black-200 projectCard">{projectData.shortDesc}</p>
            
                        <div className="projectCard">
                            <p className=" inline-block text-sm font-bold mr-4">Tech Stack: </p>
                            <div className="inline-block">
                            { projectData.techStack.map((stack,index) => (
                            <p key={index} className="inline-block mr-4 text-sm text-black-200 mb-2">{stack}</p>
                            ))}</div>
                        </div>

                        <ul className=" p-[18px] bg-blue-100 rounded-[20px] list-disc space-y-2 text-black">
                            {projectData.fullDesc.map((desc,index) => (
                            <li key={index}>{desc}</li>
                             ))}
                             <div className="flex gap-3">
                            <a href={projectData.githubLink} target="_blank"  className="text-blue-900 underline">GitHub</a>
                            </div>
                        </ul>
                        
                        <div className="self-end h-8 w-24 mr-4" onClick={() => setExpand(null)} ><Button content="Close"/></div>

                    </div>
                </div>
            </div>
        </div>
    );
}

