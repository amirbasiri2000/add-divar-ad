import { notification, wallet, menu } from "../assets/icons";
import { useWallet } from "../context/WalletContext";
import useScreenSize from "../hooks/useScreenSize";
import IconButton from "./IconButton";

const Header = () => {
  const { openWallet } = useWallet();

  const { isLG } = useScreenSize();

  return (
    <header className="bg-white sticky top-0 w-full z-100 h-[100px] flex items-center justify-between px-5 py-4 md:px-6">
      <div className="mx-auto max-w-7xl w-full">
        <div className="flex items-center justify-between w-full">
          {/* Right side - Icons for mobile */}
          {isLG ? (
            <h2 className="text-sm font-bold text-[#767681]">
              اطلاعات حساب کاربری
            </h2>
          ) : (
            <IconButton icon={menu} hasBadge={false} />
          )}

          {/* Title - Desktop */}

          {/* Right side - Desktop */}
          {/* <div className="hidden items-center gap-3 md:flex">
            <button className="relative">
              <img
                src={notification || "/placeholder.svg"}
                alt="Notifications"
                width={24}
                height={24}
              />
              <span className="absolute right-0 top-0 h-2 w-2 rounded-full bg-red-500" />
            </button>
            <button onClick={() => openWallet()} className="relative">
              <img
                src={wallet || "/placeholder.svg"}
                alt="Wallet"
                width={24}
                height={24}
              />
              <span className="absolute right-0 top-0 h-2 w-2 rounded-full bg-red-500" />
            </button>
          </div> */}

          {/* Left side - Menu icon for mobile, username for desktop */}

          <div className="flex items-center gap-3 ">
            <IconButton icon={wallet} onClick={() => openWallet()} />
            <IconButton icon={notification} hasBadge={false} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
