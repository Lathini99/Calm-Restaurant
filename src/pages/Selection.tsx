import { useNavigate } from "react-router-dom";
import HotelImg from "../assets/images/hotel.png";
import HotelImg2 from "../assets/images/hotel2.png";
import HotelImg3 from "../assets/images/Hotel3.png";
import { Button } from "../components/ui/button";

const Selection: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="w-full h-screen lg:grid lg:grid-cols-2 bg-[#F6F6F6] max-w-[1920px] mx-auto">
      <div className="hidden lg:block">
        <img src={HotelImg} alt="Image" className="object-cover h-screen " />
      </div>
      <div className="flex items-center justify-center py-12">
        <div className="grid gap-10 mx-auto">
          <div className="flex items-end text-3xl font-bold md:text-5xl xl:text-[76px] font-interBold text-[#1E1E1E]">
            Welcome Calm
            <div className="w-1 h-1 mb-2 rounded-full md:h-3 md:w-3 bg-[#D11648]"></div>
          </div>
          <div className="flex flex-col justify-center gap-5 md:flex-row">
            <div className="flex flex-col items-center justify-center group">
              <div className="w-[250px] h-[250px] rounded-xl transition-shadow duration-300 group-hover:shadow-[0px_0.5px_4px_#F498AA,0px_-0.5px_4px_#F498AA]">
                <img
                  src={HotelImg2}
                  alt="Image"
                  className="object-cover w-full h-full rounded-xl"
                />
              </div>
              <Button
                variant="outline"
                className="-mt-14 w-[130px] font-bold hover:bg-[#F498AA] hover:text-[#000000] "
                onClick={() => navigate("/login")}
              >
                Hotel
              </Button>
            </div>

            <div className="flex flex-col items-center justify-center group">
              <div className="w-[250px] h-[250px] rounded-xl transition-shadow duration-300 group-hover:shadow-[0px_0.5px_4px_#F498AA,0px_-0.5px_4px_#F498AA]">
                <img
                  src={HotelImg3}
                  alt="Image"
                  className="object-cover w-full h-full rounded-xl"
                />
              </div>
              <Button
                variant="outline"
                className="-mt-14 w-[130px] font-bold hover:bg-[#F498AA] hover:text-[#000000]"
                onClick={() => navigate("/login")}
              >
                Restaurant
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Selection;
