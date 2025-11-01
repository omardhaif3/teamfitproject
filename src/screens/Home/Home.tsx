import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { supabase, type Club } from "../../lib/supabase";
import { useAuth } from "../../lib/auth";

const sportCategories = [
  { name: "Horseback riding", image: "https://images.pexels.com/photos/1996338/pexels-photo-1996338.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { name: "Swimming", image: "https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { name: "Running", image: "https://images.pexels.com/photos/2803158/pexels-photo-2803158.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { name: "Football", image: "https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { name: "Basketball", image: "https://images.pexels.com/photos/358042/pexels-photo-358042.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { name: "Tennis", image: "https://images.pexels.com/photos/209977/pexels-photo-209977.jpeg?auto=compress&cs=tinysrgb&w=400" },
];

export const Home = (): JSX.Element => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [clubs, setClubs] = useState<Club[]>([]);

  useEffect(() => {
    loadClubs();
  }, []);

  const loadClubs = async () => {
    const { data } = await supabase
      .from("clubs")
      .select("*")
      .limit(6);

    if (data) setClubs(data);
  };

  return (
    <div className="flex min-h-screen bg-white">
      <div className="w-[250px] bg-[#2ca0aa] flex flex-col gap-4 p-6">
        <button className="w-[50px] h-[50px] flex items-center justify-center">
          <div className="w-full h-[2px] bg-white"></div>
        </button>

        <Button
          onClick={() => navigate("/home")}
          className="w-full h-[50px] bg-white hover:bg-white/90 rounded-[25px] font-bold text-[#309ea8] text-lg"
        >
          Home Page
        </Button>

        <Button
          onClick={() => navigate("/profile")}
          className="w-full h-[50px] bg-[#309ea8] hover:bg-[#2a8a94] rounded-[25px] font-bold text-white text-lg border-2 border-white"
        >
          Profile
        </Button>

        <Button
          onClick={() => navigate("/clubs")}
          className="w-full h-[50px] bg-[#309ea8] hover:bg-[#2a8a94] rounded-[25px] font-bold text-white text-lg border-2 border-white"
        >
          Clubs
        </Button>

        <Button
          onClick={() => navigate("/notifications")}
          className="w-full h-[50px] bg-[#309ea8] hover:bg-[#2a8a94] rounded-[25px] font-bold text-white text-lg border-2 border-white"
        >
          Notification
        </Button>
      </div>

      <div className="flex-1 bg-[#2ca0aa] p-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="[font-family:'Mplus_1p_Bold-Bold',Helvetica] font-bold text-white text-[48px]">
            Home Page
          </h1>
          <div className="flex items-center gap-4">
            <Button
              onClick={() => navigate("/create-club")}
              className="h-[50px] px-8 bg-white hover:bg-white/90 rounded-[25px] font-bold text-[#309ea8] text-xl"
            >
              Create Club
            </Button>
            <Button
              onClick={() => navigate("/create-match")}
              className="h-[50px] px-8 bg-white hover:bg-white/90 rounded-[25px] font-bold text-[#309ea8] text-xl"
            >
              Create Match
            </Button>
            <img
              className="w-[60px] h-[60px] object-contain"
              alt="Teamfit"
              src="/teamfit-2-3.png"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {sportCategories.map((sport, index) => (
            <div
              key={index}
              onClick={() => navigate(`/clubs?sport=${sport.name}`)}
              className="bg-white rounded-[20px] overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
            >
              <img
                src={sport.image}
                alt={sport.name}
                className="w-full h-[200px] object-cover"
              />
              <div className="p-4 text-center">
                <h3 className="font-bold text-[#309ea8] text-2xl">{sport.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
