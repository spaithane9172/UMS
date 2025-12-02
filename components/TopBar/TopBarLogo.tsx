import logo from "@/public/logo.png";
import Image from "next/image";
const TopBarLogo = () => {
  return (
    <div>
      <Image src={logo} alt="Logo" width={150} height={100} />
    </div>
  );
};

export default TopBarLogo;
