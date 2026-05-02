import React from "react";
import {
  SiYoutube,
  SiFacebook,
  SiDiscord,
  SiTiktok,
  SiRoblox,
} from "react-icons/si"; // Dùng Simple Icons cho chuẩn brand

export default function BioPage() {
  const socialLinks = [
    {
      id: 1,
      name: "YouTube",
      icon: <SiYoutube />,
      url: "https://www.youtube.com/@NAThinh17",
      color: "hover:border-red-500",
      iconColor: "text-red-500",
      desc: "Subcribe để xem clip mới nhất",
    },
    {
      id: 2,
      name: "TikTok",
      icon: <SiTiktok />,
      url: "https://www.tiktok.com/@nathinh17",
      color: "hover:border-purple-500",
      iconColor: "text-white",
      desc: "Xem clip ngắn mỗi ngày",
    },
    {
      id: 3,
      name: "Discord",
      icon: <SiDiscord />,
      url: "https://discord.com/invite/Kh9FQpnzBf",
      color: "hover:border-indigo-500",
      iconColor: "text-indigo-500",
      desc: "Tham gia lớp học bất ổn",
    },
    {
      id: 4,
      name: "Zypage",
      icon: "/zypage-logo.png",
      url: "https://zypage.com/nathinh",
      color: "hover:border-indigo-500",
      iconColor: "text-indigo-500",
      desc: "Donate cho NA Thinh qua Zypage",
    },
    {
      id: 5,
      name: "Facebook",
      icon: <SiFacebook />,
      url: "https://www.facebook.com/NAThinh18",
      color: "hover:border-blue-600",
      iconColor: "text-blue-600",
      desc: "Kết bạn giao lưu cùng mình",
    },

    {
      id: 6,
      name: "NA Thinh Blog",
      icon: "/na-white.png",
      url: "#",
      color: "hover:border-gray-400",
      iconColor: "text-cyan-400",
      desc: "Tham gia cộng đồng NA Thinh",
    },
  ];

  return (
    <div className="relative h-screen w-full bg-[#08090a] font-sans text-white flex justify-center overflow-hidden">
      {/* 🎥 VIDEO BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/bg-anime.mp4" type="video/mp4" />
          Trình duyệt của bạn không hỗ trợ video.
        </video>
        {/* Lớp phủ (Overlay) để làm tối video, giúp chữ dễ đọc hơn */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[0px]"></div>
      </div>

      {/* 🟢 Hiệu ứng Hào quang nền (Glow Background) */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div
        className="elite-scroll-bar relative px-20 py-10 z-10 h-full w-fit flex flex-col items-center"
      >
        {/* 👤 Avatar Section */}
        <header className="mb-10 text-center">
          <div className="relative w-28 h-28 mx-auto mb-5">
            <div className="w-full h-full rounded-full border-2 border-cyan-400 p-1 bg-[#08090a] shadow-[0_0_20px_rgba(34,211,238,0.3)]">
              <img
                src="/yt-avatar.jpg"
                alt="Avatar"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            {/* Online Status Dot */}
            <span className="absolute bottom-2 right-2 w-5 h-5 bg-green-500 border-4 border-[#08090a] rounded-full animate-pulse" />
          </div>

          <h1 className="text-3xl font-black tracking-tighter uppercase italic">
            NA
            <span className="text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">
              Thinh
            </span>
          </h1>
          <p className="text-gray-400 text-sm font-medium mt-2 tracking-widest uppercase">
            Animator // Developer // Gamer
          </p>
        </header>

        {/* 🔗 Links Section */}
        <div className="w-100 space-y-4">
          {socialLinks.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              className={`group flex items-center p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md transition-all duration-300 hover:scale-[1.03] hover:bg-white/10 ${link.color}`}
            >
              {/* 🖼️ Kiểm tra nếu icon là chuỗi (đường dẫn ảnh) thì dùng thẻ img, ngược lại dùng Icon Component */}
              <div
                className={`text-2xl mr-4 transition-transform duration-300 group-hover:rotate-[-12deg] group-hover:scale-125 flex-shrink-0 ${link.iconColor}`}
              >
                {typeof link.icon === "string" ? (
                  <img
                    src={link.icon}
                    alt={link.name}
                    className="w-7 h-7 object-contain"
                  />
                ) : (
                  link.icon
                )}
              </div>

              <div className="flex-1 text-left">
                <span className="block font-bold text-lg">{link.name}</span>
                <span className="block text-gray-500 text-xs">{link.desc}</span>
              </div>

              <div className="text-gray-600 group-hover:text-white group-hover:translate-x-1 transition-all">
                ➔
              </div>
            </a>
          ))}
        </div>

        {/* 🏁 Footer */}
        <footer className="mt-16 text-white-700 text-[10px] font-bold tracking-[0.2em] uppercase">
          © 2026 Powered by NA Thinh
        </footer>
      </div>
    </div>
  );
}
