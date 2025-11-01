import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Checkbox } from "../../components/ui/checkbox";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { useAuth } from "../../lib/auth";

export const Frame = (): JSX.Element => {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError("");
    setLoading(true);
    const { error } = await signIn(email, password);
    setLoading(false);

    if (error) {
      setError("Invalid email or password");
    } else {
      navigate("/home");
    }
  };
  const socialIcons = [
    {
      src: "/ellipse-1.png",
      alt: "Google login",
    },
    {
      src: "/ellipse-2.png",
      alt: "Apple login",
    },
    {
      src: "/ellipse-3.png",
      alt: "Facebook login",
    },
  ];

  return (
    <div className="relative w-[884px] h-[497px] bg-[#2ca0aa] flex flex-col items-center">
      <img
        className="absolute top-11 left-[43px] w-[30px] h-[42px]"
        alt="Back"
        src="/vector-5.svg"
      />

      <img
        className="mt-0 w-[737px] h-[218px] rounded-[101px] object-cover"
        alt="Teamfit"
        src="/teamfit-2-3.png"
      />

      <div className="w-[607px] mt-3 flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <Label className="[font-family:'Mplus_1p_Bold-Bold',Helvetica] font-bold text-white text-[32px] tracking-[0] leading-[normal]">
            Email:
          </Label>
          <Input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            className="h-[39px] rounded-[13px] border border-solid border-white bg-transparent text-white placeholder:text-white/60"
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label className="[font-family:'Mplus_1p_Bold-Bold',Helvetica] font-bold text-white text-[32px] tracking-[0] leading-[normal]">
            Password
          </Label>
          <Input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            className="h-[39px] rounded-[13px] border border-solid border-white bg-transparent text-white placeholder:text-white/60"
          />
        </div>

        <div className="flex items-center gap-2 mt-1">
          <Checkbox
            id="remember"
            className="w-[18px] h-[18px] bg-m-3syslightprimary rounded-sm data-[state=checked]:bg-m-3syslightprimary data-[state=checked]:text-white"
          />
          <Label
            htmlFor="remember"
            className="[font-family:'Mplus_1p_Bold-Bold',Helvetica] font-bold text-white text-xl tracking-[0] leading-[normal] cursor-pointer"
          >
            Remember Me
          </Label>
        </div>

        <div className="flex items-center justify-center gap-3 mt-1">
          {socialIcons.map((icon, index) => (
            <button
              key={index}
              className="w-12 h-12 rounded-full overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
            >
              <img
                className="w-full h-full object-cover"
                alt={icon.alt}
                src={icon.src}
              />
            </button>
          ))}
        </div>

        {error && (
          <div className="text-white text-center text-sm bg-red-500/20 p-2 rounded">
            {error}
          </div>
        )}

        <div className="flex justify-center mt-3">
          <Button
            onClick={handleLogin}
            disabled={loading}
            className="w-[316px] h-[55px] bg-white hover:bg-white/90 rounded-[27.5px] [font-family:'Mplus_1p_Bold-Bold',Helvetica] font-bold text-[#309ea8] text-[32px] tracking-[0] leading-[normal]">
            {loading ? "Loading..." : "Log in"}
          </Button>
        </div>
      </div>
    </div>
  );
};
