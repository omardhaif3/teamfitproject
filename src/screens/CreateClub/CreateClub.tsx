import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { supabase } from "../../lib/supabase";
import { useAuth } from "../../lib/auth";

export const CreateClub = (): JSX.Element => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    venue: "",
    venueLink: "",
    day: "",
    time: "",
    sport: "",
  });
  const [loading, setLoading] = useState(false);
  const [inviteLink, setInviteLink] = useState("");
  const [clubCreated, setClubCreated] = useState(false);

  const handleCreate = async () => {
    if (!user) return;

    setLoading(true);

    const { data: clubData, error: clubError } = await supabase
      .from("clubs")
      .insert({
        name: formData.name,
        sport_type: formData.sport,
        creator_id: user.id,
      })
      .select()
      .single();

    if (clubError || !clubData) {
      setLoading(false);
      return;
    }

    const generatedInviteLink = `${window.location.origin}/clubs/${clubData.id}`;

    await supabase
      .from("matches")
      .insert({
        club_id: clubData.id,
        name: formData.name,
        venue: formData.venue,
        venue_link: formData.venueLink,
        match_date: formData.day,
        match_time: formData.time,
        sport_type: formData.sport,
        invite_link: generatedInviteLink,
        status: 'active',
        visibility: 'public',
        created_by: user.id,
      });

    setInviteLink(generatedInviteLink);
    setClubCreated(true);
    setLoading(false);
  };

  return (
    <div className="flex min-h-screen bg-white">
      <div className="w-[250px] bg-[#2ca0aa] flex flex-col gap-4 p-6">
        <button className="w-[50px] h-[50px] flex items-center justify-center">
          <div className="w-full h-[2px] bg-white"></div>
        </button>
      </div>

      <div className="flex-1 bg-[#2ca0aa] p-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="[font-family:'Mplus_1p_Bold-Bold',Helvetica] font-bold text-white text-[48px]">
            Create Club
          </h1>
          <img
            className="w-[60px] h-[60px] object-contain"
            alt="Teamfit"
            src="/teamfit-2-3.png"
          />
        </div>

        <p className="text-white text-2xl mb-8 text-center">
          Start creating your match with friends easily!
        </p>

        <div className="max-w-[800px] mx-auto">
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-[20px] p-6">
              <Label className="font-bold text-[#309ea8] text-xl mb-2 block">
                Photo
              </Label>
              <Input
                disabled
                placeholder="Upload coming soon"
                className="h-[40px] rounded-[10px] border-2 border-[#309ea8]"
              />
            </div>

            <div className="bg-white rounded-[20px] p-6">
              <Label className="font-bold text-[#309ea8] text-xl mb-2 block">
                Name...
              </Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="h-[40px] rounded-[10px] border-2 border-[#309ea8]"
              />
            </div>

            <div className="bg-white rounded-[20px] p-6">
              <Label className="font-bold text-[#309ea8] text-xl mb-2 block">
                Choose Venue
              </Label>
              <Input
                value={formData.venue}
                onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                placeholder="Add Link..."
                className="h-[40px] rounded-[10px] border-2 border-[#309ea8]"
              />
            </div>

            <div className="bg-white rounded-[20px] p-6">
              <Label className="font-bold text-[#309ea8] text-xl mb-2 block">
                Set Time & Day
              </Label>
              <Input
                type="date"
                value={formData.day}
                onChange={(e) => setFormData({ ...formData, day: e.target.value })}
                className="h-[40px] rounded-[10px] border-2 border-[#309ea8] mb-2"
              />
              <Input
                type="time"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="h-[40px] rounded-[10px] border-2 border-[#309ea8]"
              />
            </div>

            <div className="bg-white rounded-[20px] p-6">
              <Label className="font-bold text-[#309ea8] text-xl mb-2 block">
                Sport
              </Label>
              <Input
                value={formData.sport}
                onChange={(e) => setFormData({ ...formData, sport: e.target.value })}
                placeholder="Choose..."
                className="h-[40px] rounded-[10px] border-2 border-[#309ea8]"
              />
            </div>

            <div className="bg-white rounded-[20px] p-6">
              <Label className="font-bold text-[#309ea8] text-xl mb-2 block">
                Invite Friends
              </Label>
              <Button
                onClick={() => {
                  if (inviteLink) {
                    navigator.clipboard.writeText(inviteLink);
                    alert("Invite link copied!");
                  }
                }}
                disabled={!clubCreated}
                className="w-full h-[40px] bg-[#2ca0aa] hover:bg-[#2a9aa4] rounded-[10px] font-bold text-white disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {clubCreated ? "Copy Invite Link" : "Create club first"}
              </Button>
            </div>
          </div>

          <div className="flex justify-center gap-4">
            <Button
              onClick={handleCreate}
              disabled={loading || clubCreated}
              className="w-[316px] h-[55px] bg-white hover:bg-white/90 rounded-[27.5px] font-bold text-[#309ea8] text-[32px] border-2 border-[#309ea8] disabled:opacity-50"
            >
              {loading ? "Creating..." : clubCreated ? "Club Created!" : "Create"}
            </Button>
            {clubCreated && (
              <Button
                onClick={() => navigate("/clubs")}
                className="w-[316px] h-[55px] bg-[#309ea8] hover:bg-[#2a8a94] rounded-[27.5px] font-bold text-white text-[32px] border-2 border-white"
              >
                View Clubs
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
