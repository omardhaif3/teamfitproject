import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { supabase } from "../../lib/supabase";
import { useAuth } from "../../lib/auth";

export const ProfileSetup = (): JSX.Element => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    dateOfBirth: "",
    gender: "",
    heightCm: "",
    weightKg: "",
    fitnessLevel: "",
    favoriteSports: "",
  });
  const [loading, setLoading] = useState(false);

  const handleNext = () => {
    if (step === 1) {
      setStep(2);
    }
  };

  const handleSave = async () => {
    if (!user) return;

    setLoading(true);
    const { error } = await supabase
      .from("profiles")
      .update({
        date_of_birth: formData.dateOfBirth || null,
        gender: formData.gender,
        height_cm: parseInt(formData.heightCm) || 0,
        weight_kg: parseInt(formData.weightKg) || 0,
        fitness_level: formData.fitnessLevel,
        favorite_sports: formData.favoriteSports.split(",").map(s => s.trim()).filter(Boolean),
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id);

    setLoading(false);

    if (!error) {
      navigate("/home");
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-[#2ca0aa] flex flex-col items-center py-8 px-4">
      <div className="flex items-center justify-between w-full max-w-[800px] mb-8">
        <img
          className="w-[80px] h-[80px] object-contain"
          alt="Teamfit"
          src="/teamfit-2-3.png"
        />
        <h1 className="[font-family:'Mplus_1p_Bold-Bold',Helvetica] font-bold text-white text-[48px]">
          Profile
        </h1>
        <div className="w-[80px]"></div>
      </div>

      <div className="w-[607px] max-w-full flex flex-col gap-4">
        {step === 1 && (
          <>
            <div className="flex flex-col gap-2">
              <Label className="[font-family:'Mplus_1p_Bold-Bold',Helvetica] font-bold text-white text-[28px]">
                Full Name:
              </Label>
              <Input
                disabled
                value={user?.email || ""}
                className="h-[39px] rounded-[13px] border border-solid border-white bg-white/10 text-white"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label className="[font-family:'Mplus_1p_Bold-Bold',Helvetica] font-bold text-white text-[28px]">
                Age/Date of Birth:
              </Label>
              <Input
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                className="h-[39px] rounded-[13px] border border-solid border-white bg-transparent text-white"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label className="[font-family:'Mplus_1p_Bold-Bold',Helvetica] font-bold text-white text-[28px]">
                Profile Picture (Avatar/Upload Photo):
              </Label>
              <Input
                disabled
                placeholder="Upload feature coming soon"
                className="h-[39px] rounded-[13px] border border-solid border-white bg-transparent text-white/60"
              />
            </div>

            <div className="flex flex-col gap-3">
              <Label className="[font-family:'Mplus_1p_Bold-Bold',Helvetica] font-bold text-white text-[28px] text-center">
                Gender:
              </Label>
              <div className="flex gap-4 justify-center">
                <Button
                  onClick={() => setFormData({ ...formData, gender: "Male" })}
                  className={`w-[160px] h-[50px] rounded-[25px] font-bold text-xl ${
                    formData.gender === "Male"
                      ? "bg-white text-[#309ea8]"
                      : "bg-transparent border-2 border-white text-white"
                  }`}
                >
                  Male
                </Button>
                <Button
                  onClick={() => setFormData({ ...formData, gender: "Female" })}
                  className={`w-[160px] h-[50px] rounded-[25px] font-bold text-xl ${
                    formData.gender === "Female"
                      ? "bg-white text-[#309ea8]"
                      : "bg-transparent border-2 border-white text-white"
                  }`}
                >
                  Female
                </Button>
              </div>
            </div>

            <div className="flex justify-center mt-6">
              <Button
                onClick={handleNext}
                className="w-[316px] h-[55px] bg-white hover:bg-white/90 rounded-[27.5px] font-bold text-[#309ea8] text-[32px]"
              >
                Next
              </Button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className="flex flex-col gap-2">
              <Label className="[font-family:'Mplus_1p_Bold-Bold',Helvetica] font-bold text-white text-[28px]">
                Height (cm):
              </Label>
              <Input
                type="number"
                value={formData.heightCm}
                onChange={(e) => setFormData({ ...formData, heightCm: e.target.value })}
                className="h-[39px] rounded-[13px] border border-solid border-white bg-transparent text-white"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label className="[font-family:'Mplus_1p_Bold-Bold',Helvetica] font-bold text-white text-[28px]">
                Weight (kg):
              </Label>
              <Input
                type="number"
                value={formData.weightKg}
                onChange={(e) => setFormData({ ...formData, weightKg: e.target.value })}
                className="h-[39px] rounded-[13px] border border-solid border-white bg-transparent text-white"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label className="[font-family:'Mplus_1p_Bold-Bold',Helvetica] font-bold text-white text-[28px]">
                Fitness Level: Beginner / Intermediate / Advanced:
              </Label>
              <Input
                value={formData.fitnessLevel}
                onChange={(e) => setFormData({ ...formData, fitnessLevel: e.target.value })}
                placeholder="e.g., Intermediate"
                className="h-[39px] rounded-[13px] border border-solid border-white bg-transparent text-white placeholder:text-white/60"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label className="[font-family:'Mplus_1p_Bold-Bold',Helvetica] font-bold text-white text-[28px]">
                Favorite type of sport (running, swimming, gym, yoga):
              </Label>
              <Input
                value={formData.favoriteSports}
                onChange={(e) => setFormData({ ...formData, favoriteSports: e.target.value })}
                placeholder="e.g., running, swimming"
                className="h-[39px] rounded-[13px] border border-solid border-white bg-transparent text-white placeholder:text-white/60"
              />
            </div>

            <div className="flex justify-center mt-6">
              <Button
                onClick={handleSave}
                disabled={loading}
                className="w-[316px] h-[55px] bg-white hover:bg-white/90 rounded-[27.5px] font-bold text-[#309ea8] text-[32px]"
              >
                {loading ? "Saving..." : "Save"}
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
