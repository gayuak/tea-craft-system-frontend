
import logo from "../../../assets/icons/logoIcon.png";
export function Footer() {
    return (

    <footer>
        <div className='flex justify-center items-center bg-[#333] text-white px-[30px] py-[10px]'>
            <img src={logo} alt="" className=" w-[3.5rem] h-[3.5rem] pr-[10px]"/>
            <p className="business-name pt-[10px]">CEYLON ESSENCE </p>
            <p className="ml-[10px] pt-[10px]">Copyright © 2024. All Rights Reserved</p>
        </div>

    </footer>
    );
}
