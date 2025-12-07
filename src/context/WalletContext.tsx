import { createContext, useContext, useState } from "react";

type WalletContextType = {
  isWalletOpen: boolean;
  openWallet: () => void;
  closeWallet: () => void;
};

const WalletContext = createContext<WalletContextType>({
  isWalletOpen: false,
  openWallet: () => {},
  closeWallet: () => {},
});

export const WalletProvider = ({ children }: { children: React.ReactNode }) => {
  const [isWalletOpen, setIsWalletOpen] = useState(false);

  const openWallet = () => setIsWalletOpen(true);
  const closeWallet = () => setIsWalletOpen(false);

  return (
    <WalletContext.Provider value={{ isWalletOpen, openWallet, closeWallet }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => useContext(WalletContext);
