import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { supabase, type Profile } from "../../lib/supabase";
import { useAuth } from "../../lib/auth";

export const Profile = (): JSX.Element => {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    if (user) {
      loadProfile();
    }
  }, [user]);

  const loadProfile = async () => {
    if (!user) return;

    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle();

    if (data) setProfile(data);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/welcome");
  };

  if (!profile) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#2ca0aa]">
        <p className="text-white text-2xl">Loading...</p>
      </div>
    );
  }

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
          className="w-full h-[50px] bg-white hover:bg-white/90 rounded-[25px] font-bold text-[#309ea8] text-lg"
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

        <div className="mt-auto">
          <Button
            onClick={handleSignOut}
            className="w-full h-[50px] bg-red-500 hover:bg-red-600 rounded-[25px] font-bold text-white text-lg"
          >
            Sign Out
          </Button>
        </div>
      </div>

      <div className="flex-1 bg-[#2ca0aa] p-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="[font-family:'Mplus_1p_Bold-Bold',Helvetica] font-bold text-white text-[48px]">
            Profile
          </h1>
          <img
            className="w-[60px] h-[60px] object-contain"
            alt="Teamfit"
            src="/teamfit-2-3.png"
          />
        </div>

        <div className="max-w-[800px] mx-auto bg-white/10 backdrop-blur-sm border-2 border-white rounded-[30px] p-8">
          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-white text-xl mb-2">Full Name</h3>
              <p className="text-white text-lg bg-white/20 rounded-[15px] p-4">
                {profile.full_name || "Not set"}
              </p>
            </div>

            <div>
              <h3 className="font-bold text-white text-xl mb-2">Email</h3>
              <p className="text-white text-lg bg-white/20 rounded-[15px] p-4">
                {profile.email}
              </p>
            </div>

            <div>
              <h3 className="font-bold text-white text-xl mb-2">Phone Number</h3>
              <p className="text-white text-lg bg-white/20 rounded-[15px] p-4">
                {profile.phone_number || "Not set"}
              </p>
            </div>

            <div>
              <h3 className="font-bold text-white text-xl mb-2">Date of Birth</h3>
              <p className="text-white text-lg bg-white/20 rounded-[15px] p-4">
                {profile.date_of_birth || "Not set"}
              </p>
            </div>

            <div>
              <h3 className="font-bold text-white text-xl mb-2">Gender</h3>
              <p className="text-white text-lg bg-white/20 rounded-[15px] p-4">
                {profile.gender || "Not set"}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <h3 className="font-bold text-white text-xl mb-2">Height (cm)</h3>
                <p className="text-white text-lg bg-white/20 rounded-[15px] p-4">
                  {profile.height_cm || "Not set"}
                </p>
              </div>
              <div>
                <h3 className="font-bold text-white text-xl mb-2">Weight (kg)</h3>
                <p className="text-white text-lg bg-white/20 rounded-[15px] p-4">
                  {profile.weight_kg || "Not set"}
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-white text-xl mb-2">Fitness Level</h3>
              <p className="text-white text-lg bg-white/20 rounded-[15px] p-4">
                {profile.fitness_level || "Not set"}
              </p>
            </div>

            <div>
              <h3 className="font-bold text-white text-xl mb-2">Favorite Sports</h3>
              <p className="text-white text-lg bg-white/20 rounded-[15px] p-4">
                {profile.favorite_sports?.join(", ") || "Not set"}
              </p>
            </div>

            <div className="flex justify-center mt-8">
              <Button
                onClick={() => navigate("/profile-setup")}
                className="w-[316px] h-[55px] bg-white hover:bg-white/90 rounded-[27.5px] font-bold text-[#309ea8] text-[24px]"
              >
                Edit Profile
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
