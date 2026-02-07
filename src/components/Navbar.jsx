export default function Navbar(){
    return(
        <div className=" fixed flex justify-around h-8 w-80 text-white z-50">
            <a href="#About" className="border-b-4 border-transparent hover:border-white">About</a>
            <a href="#Skill" className="border-b-4 border-transparent hover:border-white">Skills</a>
            <a href="#Projects" className="border-b-4 border-transparent hover:border-white">Projects</a>
            <a href="#Experience" className="border-b-4 border-transparent hover:border-white">Experience</a>
        </div>
    );
}