import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/button";

export const Welcome = (): JSX.Element => {
  const navigate = useNavigate();

  return (
    <div className="relative w-full min-h-screen bg-[#2ca0aa] flex flex-col items-center justify-center px-4">
      <img
        className="w-[737px] max-w-full h-auto rounded-[101px] object-cover"
        alt="Teamfit"
        src="/teamfit-2-3.png"
      />

      <h1 className="mt-8 [font-family:'Mplus_1p_Bold-Bold',Helvetica] font-bold text-white text-[64px] tracking-[0] leading-[normal]">
        TeamFit
      </h1>

      <div className="flex flex-col gap-4 mt-12 w-[400px] max-w-full">
        <Button
          onClick={() => navigate("/login")}
          className="w-full h-[55px] bg-white hover:bg-white/90 rounded-[27.5px] [font-family:'Mplus_1p_Bold-Bold',Helvetica] font-bold text-[#309ea8] text-[32px] tracking-[0] leading-[normal]"
        >
          Log in
        </Button>

        <div className="text-center text-white text-xl">Or</div>

        <Button
          onClick={() => navigate("/signup")}
          className="w-full h-[55px] bg-white hover:bg-white/90 rounded-[27.5px] [font-family:'Mplus_1p_Bold-Bold',Helvetica] font-bold text-[#309ea8] text-[32px] tracking-[0] leading-[normal]"
        >
          Sign up
        </Button>
      </div>
    </div>
  );
};
