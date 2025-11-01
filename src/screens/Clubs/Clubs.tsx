import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { supabase, type Club, type Match } from "../../lib/supabase";

type ClubWithMatch = Club & {
  matches?: Match[];
};

export const Clubs = (): JSX.Element => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const sportFilter = searchParams.get("sport");
  const [clubs, setClubs] = useState<ClubWithMatch[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadClubs();
  }, [sportFilter]);

  const loadClubs = async () => {
    let query = supabase.from("clubs").select(`
      *,
      matches (*)
    `);

    if (sportFilter) {
      query = query.eq("sport_type", sportFilter);
    }

    const { data } = await query;
    if (data) setClubs(data as ClubWithMatch[]);
  };

  const filteredClubs = clubs.filter((club) =>
    club.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-white">
      <div className="w-[250px] bg-[#2ca0aa] flex flex-col gap-4 p-6">
        <button className="w-[50px] h-[50px] flex items-center justify-center">
          <div className="w-full h-[2px] bg-white"></div>
        </button>

        <Button
          onClick={() => navigate("/home")}
          className="w-full h-[50px] bg-[#309ea8] hover:bg-[#2a8a94] rounded-[25px] font-bold text-white text-lg border-2 border-white"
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
          className="w-full h-[50px] bg-white hover:bg-white/90 rounded-[25px] font-bold text-[#309ea8] text-lg"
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
            {sportFilter || "Clubs"}
          </h1>
          <img
            className="w-[60px] h-[60px] object-contain"
            alt="Teamfit"
            src="/teamfit-2-3.png"
          />
        </div>

        <div className="mb-6">
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="search groups or clubs..."
            className="w-full h-[50px] rounded-[25px] border-2 border-white bg-transparent text-white placeholder:text-white/60 text-lg px-6"
          />
        </div>

        <div className="flex flex-col gap-4">
          {filteredClubs.map((club) => {
            const match = club.matches?.[0];
            return (
              <div
                key={club.id}
                className="bg-white rounded-[20px] p-6 flex items-center justify-between hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-6">
                  <div className="w-[80px] h-[80px] bg-[#2ca0aa] rounded-[20px] flex items-center justify-center">
                    <span className="text-white text-3xl font-bold">
                      {club.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold text-[#309ea8] text-2xl mb-2">
                      {club.name}
                    </h3>
                    {match && (
                      <div className="flex gap-4 text-[#309ea8] text-lg">
                        <span>{match.match_time || "TBD"}</span>
                        <span>
                          {match.current_participants} / {match.max_participants}
                        </span>
                        <span>{match.venue || "TBD"}</span>
                      </div>
                    )}
                  </div>
                </div>
                <Button className="h-[50px] px-8 bg-[#2ca0aa] hover:bg-[#2a9aa4] rounded-[25px] font-bold text-white text-xl">
                  join
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
