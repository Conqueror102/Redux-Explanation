import React from "react";
import ProPic from "./assets/me1.jpg"
import LogoPic from "./assets/react.svg"
export const Card = () => {

    const TeamDetails =[
        {
            Skill:"product management",
            image: ProPic,
            name:"victor",
            logo:LogoPic,
            company:"venture Gardern Group"
        },
        {
            Skill:"FullStack Engineer",
            image: ProPic,
            name:"Daniel",
            logo:LogoPic,
            company:"Kode10x"
        },
        {
            Skill:"FullStack Engineer",
            image: ProPic,
            name:"Daniel",
            logo:LogoPic,
            company:"Kode10x"
        },
        {
            Skill:"FullStack Engineer",
            image: ProPic,
            name:"Daniel",
            logo:LogoPic,
            company:"Kode10x"
        },

        
    ]
    return(
        <div className="w-full grid grid-cols-4 gap-2 p-5 bg-gray-500  ">
           {TeamDetails.map((data, index)=>(
             <div key={index} className="h-135 w-75 bg-white rounded-2xl flex flex-col justify-betwee items-center gap-[20px] relative ">
                <div className="bg-white rounded-2xl absolute p-[4px] top-[10px] right-[10px]">{data.Skill}</div>
                <div>
                    <img src={data.image} alt="Profile" style={{height: "300px", borderTopLeftRadius: "15px", borderTopRightRadius: "15px"}} />
                </div>
                
                <div className="w-full h-full flex flex-col justify-around pl-2">
                    <h2 className="text-2xl text-black" >{data.name}</h2>
                    <p className="text-gray-500">{data.company}</p>
                    <img src={data.logo} alt="Logo" className="w-[80px]" />
                    
                </div>
               
                <button className="w-[90%] text-[15px] cursor-pointer text-[#22249f] border-1 border-[#22249f] rounded-md mb-4 pt-[10px] pb-[10px] pr-[20px] pl-[20px] " >Read More</button>
            </div>
           ))}
        </div>
    )
}

