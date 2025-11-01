import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { supabase } from "../../lib/supabase";
import { useAuth } from "../../lib/auth";

export const CreateMatch = (): JSX.Element => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    sportType: "",
    venue: "",
    venueLink: "",
    dateTime: "",
    maxParticipants: "10",
    status: "active",
    visibility: "public",
  });
  const [loading, setLoading] = useState(false);
  const [inviteLink, setInviteLink] = useState("");
  const [matchCreated, setMatchCreated] = useState(false);

  const handleCreate = async () => {
    if (!user) return;

    if (!formData.sportType || !formData.dateTime) {
      alert("Please fill in sport type and date/time");
      return;
    }

    setLoading(true);

    const dateTimeObj = new Date(formData.dateTime);
    const matchDate = dateTimeObj.toISOString().split('T')[0];
    const matchTime = dateTimeObj.toTimeString().split(' ')[0].substring(0, 5);

    const matchName = `${formData.sportType} Match - ${matchDate}`;

    const { data: matchData, error: matchError } = await supabase
      .from("matches")
      .insert({
        sport_type: formData.sportType,
        venue: formData.venue,
        venue_link: formData.venueLink,
        date_time: formData.dateTime,
        max_participants: parseInt(formData.maxParticipants),
        current_participants: 1,
        status: formData.status,
        visibility: formData.visibility,
        creator_id: user.id,
      })
      .select()
      .single();

    if (matchError || !matchData) {
      console.error("Error creating match:", matchError);
      alert("Error creating match. Please try again.");
      setLoading(false);
      return;
    }

    const generatedInviteLink = `${window.location.origin}/matches/${matchData.id}`;

    await supabase
      .from("matches")
      .update({ invite_link: generatedInviteLink })
      .eq("id", matchData.id);

    await supabase
      .from("match_participations")
      .insert({
        match_id: matchData.id,
        user_id: user.id,
        status: "joined",
      });

    setInviteLink(generatedInviteLink);
    setMatchCreated(true);
    setLoading(false);
  };

  const handleCopyInviteLink = () => {
    if (inviteLink) {
      navigator.clipboard.writeText(inviteLink);
      alert("Invite link copied to clipboard!");
    }
  };

  return (
    <div className="flex min-h-screen bg-white">
      <div className="w-[250px] bg-[#2ca0aa] flex flex-col gap-4 p-6">
        <button
          onClick={() => navigate(-1)}
          className="w-[50px] h-[50px] flex items-center justify-center hover:bg-white/10 rounded-lg transition-colors"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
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
            Create Match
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
                Sport Type
              </Label>
              <Input
                value={formData.sportType}
                onChange={(e) => setFormData({ ...formData, sportType: e.target.value })}
                placeholder="e.g., Football, Basketball"
                className="h-[40px] rounded-[10px] border-2 border-[#309ea8]"
              />
            </div>

            <div className="bg-white rounded-[20px] p-6">
              <Label className="font-bold text-[#309ea8] text-xl mb-2 block">
                Date & Time
              </Label>
              <Input
                type="datetime-local"
                value={formData.dateTime}
                onChange={(e) => setFormData({ ...formData, dateTime: e.target.value })}
                className="h-[40px] rounded-[10px] border-2 border-[#309ea8]"
              />
            </div>

            <div className="bg-white rounded-[20px] p-6">
              <Label className="font-bold text-[#309ea8] text-xl mb-2 block">
                Venue
              </Label>
              <Input
                value={formData.venue}
                onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                placeholder="Stadium name or address"
                className="h-[40px] rounded-[10px] border-2 border-[#309ea8]"
              />
            </div>

            <div className="bg-white rounded-[20px] p-6">
              <Label className="font-bold text-[#309ea8] text-xl mb-2 block">
                Venue Link
              </Label>
              <Input
                value={formData.venueLink}
                onChange={(e) => setFormData({ ...formData, venueLink: e.target.value })}
                placeholder="Google Maps link"
                className="h-[40px] rounded-[10px] border-2 border-[#309ea8]"
              />
            </div>

            <div className="bg-white rounded-[20px] p-6">
              <Label className="font-bold text-[#309ea8] text-xl mb-2 block">
                Max Participants
              </Label>
              <Input
                type="number"
                value={formData.maxParticipants}
                onChange={(e) => setFormData({ ...formData, maxParticipants: e.target.value })}
                min="2"
                max="100"
                className="h-[40px] rounded-[10px] border-2 border-[#309ea8]"
              />
            </div>

            <div className="bg-white rounded-[20px] p-6">
              <Label className="font-bold text-[#309ea8] text-xl mb-2 block">
                Gamification
              </Label>
              <select
                value={formData.visibility}
                onChange={(e) => setFormData({ ...formData, visibility: e.target.value })}
                className="w-full h-[40px] rounded-[10px] border-2 border-[#309ea8] px-3"
              >
                <option value="public">Public</option>
                <option value="private">Private</option>
                <option value="invite_only">Invite Only</option>
              </select>
            </div>

            <div className="bg-white rounded-[20px] p-6 col-span-2">
              <Label className="font-bold text-[#309ea8] text-xl mb-2 block">
                Invite Friends
              </Label>
              {matchCreated && inviteLink ? (
                <div className="space-y-2">
                  <Input
                    value={inviteLink}
                    readOnly
                    className="h-[40px] rounded-[10px] border-2 border-[#309ea8] bg-gray-50"
                  />
                  <Button
                    onClick={handleCopyInviteLink}
                    className="w-full h-[40px] bg-[#2ca0aa] hover:bg-[#2a9aa4] rounded-[10px] font-bold text-white"
                  >
                    Copy Invite Link
                  </Button>
                </div>
              ) : (
                <Button
                  disabled
                  className="w-full h-[40px] bg-gray-300 rounded-[10px] font-bold text-gray-500 cursor-not-allowed"
                >
                  Create match first
                </Button>
              )}
            </div>
          </div>

          <div className="flex justify-center gap-4">
            <Button
              onClick={handleCreate}
              disabled={loading || matchCreated}
              className="w-[316px] h-[55px] bg-white hover:bg-white/90 rounded-[27.5px] font-bold text-[#309ea8] text-[32px] border-2 border-[#309ea8] disabled:opacity-50"
            >
              {loading ? "Creating..." : matchCreated ? "Match Created!" : "Created"}
            </Button>
            {matchCreated && (
              <Button
                onClick={() => navigate("/clubs")}
                className="w-[316px] h-[55px] bg-[#309ea8] hover:bg-[#2a8a94] rounded-[27.5px] font-bold text-white text-[32px] border-2 border-white"
              >
                View Matches
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
