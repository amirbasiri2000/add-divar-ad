import Header from "./components/Header";
import Wallet from "./components/Wallet";
import { useWallet } from "./context/WalletContext";
import ToursPage from "./pages/Tours";

function App() {
  const { isWalletOpen, closeWallet } = useWallet();

  return (
    <>
      <div className="grid grid-cols-12 gap-4 bg-[#F4F4F8] lg:px-10 lg:py-6">
        <div className="hidden lg:block lg:col-span-3 bg-white"></div>
        <div className="col-span-12 lg:col-span-9 bg-[#F4F4F8] w-full min-h-screen">
          <div className="lg:container w-full overflow-x-hidden md:px-5 mx-auto">
            <Header />
            <ToursPage />
          </div>
        </div>
      </div>

      {/* Wallet Overlay */}
      {isWalletOpen && <Wallet onClose={closeWallet} />}
    </>
  );
}

export default App;
