import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { supabase, type Notification } from "../../lib/supabase";
import { useAuth } from "../../lib/auth";

export const Notifications = (): JSX.Element => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    if (user) {
      loadNotifications();
    }
  }, [user]);

  const loadNotifications = async () => {
    if (!user) return;

    const { data } = await supabase
      .from("notifications")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (data) setNotifications(data);
  };

  const getTimeAgo = (timestamp: string) => {
    const now = new Date();
    const then = new Date(timestamp);
    const hours = Math.floor((now.getTime() - then.getTime()) / (1000 * 60 * 60));

    if (hours < 1) return "Just now";
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "match":
        return "🔔";
      case "club":
        return "⚽";
      case "reminder":
        return "👥";
      default:
        return "ℹ️";
    }
  };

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
          className="w-full h-[50px] bg-[#309ea8] hover:bg-[#2a8a94] rounded-[25px] font-bold text-white text-lg border-2 border-white"
        >
          Clubs
        </Button>

        <Button
          onClick={() => navigate("/notifications")}
          className="w-full h-[50px] bg-white hover:bg-white/90 rounded-[25px] font-bold text-[#309ea8] text-lg"
        >
          Notification
        </Button>
      </div>

      <div className="flex-1 bg-[#2ca0aa] p-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="[font-family:'Mplus_1p_Bold-Bold',Helvetica] font-bold text-white text-[48px]">
            Notifications
          </h1>
          <img
            className="w-[60px] h-[60px] object-contain"
            alt="Teamfit"
            src="/teamfit-2-3.png"
          />
        </div>

        <div className="flex flex-col gap-4 max-w-[900px] mx-auto">
          {notifications.length === 0 ? (
            <div className="text-white text-center text-xl p-8">
              No notifications yet
            </div>
          ) : (
            notifications.map((notification) => (
              <div
                key={notification.id}
                className="bg-white/10 backdrop-blur-sm border-2 border-white rounded-[20px] p-6 flex items-center justify-between hover:bg-white/20 transition-colors"
              >
                <div className="flex items-center gap-6">
                  <div className="w-[60px] h-[60px] bg-white/20 rounded-full flex items-center justify-center text-3xl">
                    {getIcon(notification.type)}
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-xl mb-1">
                      {notification.title}
                    </h3>
                    <p className="text-white/90 text-lg">{notification.message}</p>
                  </div>
                </div>
                <div className="text-white text-lg">{getTimeAgo(notification.created_at)}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
