import AddPosts from "@/Components/AddPosts";
import Feeds from "@/Components/Feeds";
import LeftMenu from "@/Components/LeftMenu";
import RightMenu from "@/Components/RightMenu";
import Stories from "@/Components/Stories";
import Image from "next/image";


export default function Home() {
  return (
    <div className="d-flex text-white pt-4 w-100">

      {/* Sidebar */}
      <div
        className="position-sticky d-none d-xl-block flex-shrink-0"
        style={{ width: "260px" }}
      >
        <LeftMenu type="home" />
      </div>

      {/* Main Content */}
      <div className="flex-grow-1 px-3">
        <div className="d-flex flex-column gap-4 mx-auto" style={{ maxWidth: "1050px" }}>
          <Stories />
          <AddPosts />
          <Feeds />
        </div>
      </div>
      <div className="hidden lg:block "><RightMenu/></div>
    </div>

















    // <div className= " text-white flex  gap-6 pt-6">
    //   <div className="hidden xl:block w-[30%]"><LeftMenu type="home" /></div>
    //   <div className="w-full lg:w-[70%] xl:w-[70%]">
    //     <div className="flex flex-col gap-6" >
    //       <Stories/>
    //       <AddPosts/>
    //       <Feeds/>
    //     </div>
    //   </div>
    //   {/* <div className="hidden lg:block w-[30%]"><RightMenu/></div> */}
    // </div>
  );
}