import { CheckCircle, MapPin, Mail } from "lucide-react";
import portraitImg from "@/assets/portrait.png";

interface ProfileHeaderProps {
  name: string;
  designation: string;
  businessName: string; 
  email?: string;
}

const ProfileHeader = ({ name, designation, businessName, email }: ProfileHeaderProps) => {
  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row items-start gap-8">
        {/* Left: personal details */}
        <div className="flex-1 text-left pt-2">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              {name}
            </h1>
            <CheckCircle className="w-5 h-5 text-verified fill-verified stroke-primary-foreground flex-shrink-0" />
          </div>

          <p className="mt-3 text-sm sm:text-base font-semibold text-primary">
            {designation}
          </p>

          <div className="mt-3 flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <p className="text-sm sm:text-base">{businessName}</p>
          </div>

          {email && (
            <div className="mt-2 flex items-center gap-2 text-muted-foreground">
              <Mail className="w-4 h-4" />
              <p className="text-sm sm:text-base">{email}</p>
            </div>
          )}
        </div>

        {/* Right: full image (no rounded avatar) */}
        <div className="relative shrink-0 w-full sm:w-[240px] md:w-[280px] h-[240px] md:h-[300px] overflow-hidden rounded-3xl shadow-lg">
          <img
            src={portraitImg}
            alt={name}
            className="absolute inset-0 w-full h-full object-cover object-[center_20%] opacity-90 transition-transform duration-700 hover:scale-[1.03]"
          />

          {/* Gradient + opacity overlays */}
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/35 via-purple-500/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />

          {/* subtle highlight */}
          <div className="absolute -top-10 -left-10 h-28 w-28 rounded-full bg-white/10 blur-xl animate-pulse" />
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;