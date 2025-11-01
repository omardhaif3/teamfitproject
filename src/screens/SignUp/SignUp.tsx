import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { useAuth } from "../../lib/auth";

export const SignUp = (): JSX.Element => {
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    fullName: "",
    phoneNumber: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    setError("");

    if (!formData.email || !formData.password || !formData.fullName || !formData.phoneNumber) {
      setError("All fields are required");
      return;
    }

    setLoading(true);
    const { error } = await signUp(
      formData.email,
      formData.password,
      formData.fullName,
      formData.phoneNumber
    );
    setLoading(false);

    if (error) {
      setError(error.message);
    } else {
      navigate("/profile-setup");
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-[#2ca0aa] flex flex-col items-center py-8 px-4">
      <img
        onClick={() => navigate("/welcome")}
        className="absolute top-11 left-[43px] w-[30px] h-[42px] cursor-pointer"
        alt="Back"
        src="/vector-5.svg"
      />

      <img
        className="mt-0 w-[300px] h-auto rounded-[101px] object-cover"
        alt="Teamfit"
        src="/teamfit-2-3.png"
      />

      <h1 className="mt-4 [font-family:'Mplus_1p_Bold-Bold',Helvetica] font-bold text-white text-[48px] tracking-[0] leading-[normal]">
        TeamFit
      </h1>

      <div className="w-[607px] max-w-full mt-6 flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <Label className="[font-family:'Mplus_1p_Bold-Bold',Helvetica] font-bold text-white text-[32px] tracking-[0] leading-[normal]">
            Email:
          </Label>
          <Input
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            type="email"
            className="h-[39px] rounded-[13px] border border-solid border-white bg-transparent text-white placeholder:text-white/60"
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label className="[font-family:'Mplus_1p_Bold-Bold',Helvetica] font-bold text-white text-[32px] tracking-[0] leading-[normal]">
            Password:
          </Label>
          <Input
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            type="password"
            className="h-[39px] rounded-[13px] border border-solid border-white bg-transparent text-white placeholder:text-white/60"
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label className="[font-family:'Mplus_1p_Bold-Bold',Helvetica] font-bold text-white text-[32px] tracking-[0] leading-[normal]">
            Full Name:
          </Label>
          <Input
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            className="h-[39px] rounded-[13px] border border-solid border-white bg-transparent text-white placeholder:text-white/60"
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label className="[font-family:'Mplus_1p_Bold-Bold',Helvetica] font-bold text-white text-[32px] tracking-[0] leading-[normal]">
            Phone Number:
          </Label>
          <Input
            value={formData.phoneNumber}
            onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
            type="tel"
            className="h-[39px] rounded-[13px] border border-solid border-white bg-transparent text-white placeholder:text-white/60"
          />
        </div>

        {error && (
          <div className="text-white text-center text-sm bg-red-500/20 p-2 rounded">
            {error}
          </div>
        )}

        <div className="flex justify-center mt-3">
          <Button
            onClick={handleSignUp}
            disabled={loading}
            className="w-[316px] h-[55px] bg-white hover:bg-white/90 rounded-[27.5px] [font-family:'Mplus_1p_Bold-Bold',Helvetica] font-bold text-[#309ea8] text-[32px] tracking-[0] leading-[normal]"
          >
            {loading ? "Loading..." : "Sign up"}
          </Button>
        </div>
      </div>
    </div>
  );
};
