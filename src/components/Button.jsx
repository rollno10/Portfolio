export default function Button({buttonType,content,dest_link}){
    return(
        <>
        { (buttonType === 'Navigate') ? (<a href={dest_link}  className="px-5 py-3 border-2 border-blue-300 rounded-[50px] h-10 w-28 text-sm font-semibold text-white ">{content}</a>)
            : (<a href={dest_link} target="_blank" rel="noopener noreferer" className="bg-blue-400 rounded-[50px] px-5 py-3 text-sm font-semibold text-white cursor-pointer">{content}</a>)
         } 
        </>
    );
}