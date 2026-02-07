export default function SkillCard({skillData}){

    return(

        <div className="h-[350px] w-[250px] perspective group hover:scale-105 ">
        <div className="relative h-full w-full duration-700 transform transform-style-preserve-3d group-hover:rotate-y-180 ">
            
        {/*front card*/}
        <div className=" absolute h-full w-full flex flex-col rounded-[20px] border-4 overflow-hidden backface-hidden  ">
            
                <div className="h-1/2 w-full rounded-b-[20px] rounded-t-[15px] bg-white ">
                    <img src={skillData.domain_img} alt={skillData.domain_name} className=" h-full w-full object-contain"/>
                </div>

                <div className="px-4">
                    <p className="text-white font-bold text-2xl">{skillData.domain_name}</p>
                    <p className="text-base text-green-200">{skillData.description}</p>
                </div>
        </div>

        {/*card back*/}
            <div className="absolute bg-white gap-3 p-2 h-full w-full rounded-[20px] backface-hidden rotate-y-180 ">
            <div className="flex justify-evenly px-4 h-full w-full rounded-[20px] border-2 border-blue-900">
            
            
            <div className=" h-full w-full flex flex-col justify-evenly">
                { skillData.skill_list.map((skill) => (
                <div className="h-[50px] w-[50px] self-center"><img src={skill.logo} alt="skill" className="h-full w-full object-cover"/></div>
            ))}
            </div>
            
            <div className="h-full w-full flex flex-col justify-evenly">
                { skillData.skill_list.map((skill) => (
                <div><p className="self-center">{skill.name}</p></div>
            ))}
            </div>
            </div>
        </div>
        </div>
        </div>
    );
}