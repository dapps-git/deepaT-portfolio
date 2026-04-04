import ProfileHeader from "@/components/ProfileHeader";
// import SocialIcons from "@/components/SocialIcons";
import PhoneNumbers from "@/components/PhoneNumbers";
import LinkButton from "@/components/LinkButton";
import { Globe, Linkedin, Facebook, ShoppingBag, Mail, Video, Instagram } from "lucide-react";

const phones = [ 
  { label: "Number ", number: "+91 9746079860" },
];7
 
const links = [ 
  { title: "Atom Science Institute", url: "https://www.atominstitute.co.in/", icon: <Globe className="w-4 h-4" /> },
  { title: "Connect on LinkedIn", url: "https://www.linkedin.com/in/deepa-vt-524b5a3b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", icon: <Linkedin className="w-4 h-4" /> },
  { title: "Follow on Facebook", url: "https://www.facebook.com/share/1AbcMQeJnF/", icon: <Facebook className="w-4 h-4" /> },
  { title: "Follow on Instagram", url: "https://www.instagram.com/deepa.v.t/", icon: <Instagram className="w-4 h-4" /> },
  { title: "Follow Atom Science Institute", url: "https://www.instagram.com/atom_valanchery/", icon: <Instagram className="w-4 h-4" /> },
  // { title: "Join My Newsletter", url: "https://newsletter.example.com", icon: <Mail className="w-4 h-4" /> },
  // { title: "Shop My Store", url: "https://store.example.com", icon: <ShoppingBag className="w-4 h-4" /> },
  // { title: "Watch Latest Video", url: "https://youtube.com", icon: <Video className="w-4 h-4" /> },
];

const Index = () => {
  return (
    <div className="min-h-screen relative overflow-hidden px-4 py-12 flex items-center justify-center bg-gradient-to-b from-indigo-50 via-purple-50 to-white">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="hero-blob hero-blob-1" />
        <div className="hero-blob hero-blob-2" />
        <div className="hero-grid" />
      </div>

      <div className="relative z-10 w-full max-w-2xl">
        <div className="rounded-3xl border border-border/50 bg-white/65 backdrop-blur px-6 py-8 sm:px-8 flex flex-col gap-6 shadow-[0_20px_60px_-30px_rgba(99,102,241,0.35)]">
          <ProfileHeader
            name="Deepa T"
            designation="Assistant Professor & Director of Atom Institute"
            businessName="Education & Training"
            email="ddeepz36@gmail.com"
          />

        {/* <SocialIcons /> */}

        <PhoneNumbers phones={phones} />

        <div className="w-full flex flex-col gap-1 mt-1">
          {links.map((link) => (
            <LinkButton
              key={link.title}
              title={link.title}
              url={link.url}
              icon={link.icon}
            />
          ))}
        </div>
 
          <p className="text-[10px] text-muted-foreground mt-2 text-left">
            Powered by Dapps Solution LLC
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
