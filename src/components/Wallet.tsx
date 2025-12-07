"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

import { arrowRight, arrowUpGreen, plus, arrowDownRed } from "../assets/icons";
import SearchBar from "./SearchBar";

interface WalletProps {
  onClose: () => void;
}

const transactions = [
  {
    id: 1,
    title: "انتشار تور",
    amount: "-97,000,000",
    currency: "تومان",
    date: "15:04 - 24/05/03",
    type: "decrease",
  },
  {
    id: 2,
    title: "تمدید تور",
    amount: "+97,000,000",
    currency: "تومان",
    date: "15:04 - 24/05/03",
    type: "increase",
  },
  {
    id: 3,
    title: "آپلود تصویر",
    amount: "-97,000,000",
    currency: "تومان",
    date: "15:04 - 24/05/03",
    type: "decrease",
  },
  {
    id: 4,
    title: "تکثیر تور",
    amount: "-97,000,000",
    currency: "تومان",
    date: "15:04 - 24/05/03",
    type: "decrease",
  },
  {
    id: 5,
    title: "کارت بانکی",
    amount: "+97,000,000",
    currency: "تومان",
    date: "15:04 - 24/05/03",
    type: "increase",
  },
];

const drawerVariants: Variants = {
  hidden: { x: "-100%" }, // off-screen left
  visible: {
    x: "0%",
    transition: { type: "spring", stiffness: 300, damping: 30 },
  },
  exit: {
    x: "100%", // animate out to the right
    transition: { ease: "easeInOut", duration: 0.28 },
  },
};

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.18 } },
  exit: { opacity: 0, transition: { duration: 0.18 } },
};

export default function Wallet({ onClose }: WalletProps) {
  const [activeTab, setActiveTab] = useState<"all" | "increase" | "decrease">(
    "all"
  );
  const [searchQuery, setSearchQuery] = useState("");

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <>
      {/* Overlay */}
      <motion.div
        className="fixed inset-0 z-998 bg-black/50"
        variants={overlayVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <motion.aside
        dir="rtl"
        className="fixed left-0 top-0 bottom-0 z-999 w-full max-w-[480px] bg-white shadow-xl 
                   lg:rounded-r-3xl lg:h-full overflow-y-auto"
        variants={drawerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <button onClick={onClose} className="cursor-pointer">
                <img
                  src={arrowRight || "/placeholder.svg"}
                  alt="Back"
                  width={24}
                  height={24}
                />
              </button>
              <h2 className="text-lg font-bold text-[#434349]">کیف پول</h2>
              <div className="w-6" />
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            {/* Balance Section */}
            <div className="px-6 py-8 text-center">
              <div className="mb-2 text-2xl font-bold text-[#434349]">
                150,000,000
              </div>
              <div className="mb-6 text-sm text-[#93949D]">موجودی (تومان)</div>
              <button className="mx-auto h-16 w-[231px] flex items-center justify-center gap-2 rounded-[18px] bg-primary px-8 py-3 text-base font-medium text-white">
                <img
                  src={plus || "/placeholder.svg"}
                  alt="Plus"
                  width={20}
                  height={20}
                  className="brightness-0 invert"
                />
                <span>افزودن موجودی</span>
              </button>
            </div>

            {/* Tabs */}
            <div className="bg-[#F4F4F8] px-6 py-6">
              <div className="flex gap-3">
                <button
                  onClick={() => setActiveTab("all")}
                  className={`rounded-xl px-4 py-2 text-base font-bold transition-colors ${
                    activeTab === "all"
                      ? "bg-primary text-white"
                      : " text-[#93949D]"
                  }`}
                >
                  همه
                </button>
                <button
                  onClick={() => setActiveTab("increase")}
                  className={`rounded-xl px-4 py-2 text-base font-bold transition-colors ${
                    activeTab === "increase"
                      ? "bg-primary text-white"
                      : " text-[#93949D]"
                  }`}
                >
                  افزایش
                </button>
                <button
                  onClick={() => setActiveTab("decrease")}
                  className={`rounded-xl px-4 py-2 text-base font-bold transition-colors ${
                    activeTab === "decrease"
                      ? "bg-primary text-white"
                      : " text-[#93949D]"
                  }`}
                >
                  کاهش
                </button>
              </div>
            </div>

            {/* Search */}
            <div className="bg-[#F4F4F8] px-4">
              <SearchBar value={searchQuery} onChange={setSearchQuery} />
            </div>

            {/* Transactions */}
            <div className="px-4 py-4 bg-[#F4F4F8]">
              <div className="space-y-3">
                {transactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between rounded-2xl bg-white py-6 px-5"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-full ${
                          transaction.type === "increase"
                            ? "bg-green-100"
                            : "bg-red-100"
                        }`}
                      >
                        <img
                          src={
                            transaction.type === "increase"
                              ? arrowUpGreen
                              : arrowDownRed
                          }
                          alt="Arrow"
                          width={16}
                          height={16}
                        />
                      </div>
                      <div>
                        <div className="mb-1 text-lg font-bold text-[#434349]">
                          {transaction.title}
                        </div>
                      </div>
                    </div>
                    <div>
                      <p className="flex items-center text-left">
                        <span
                          dir="ltr"
                          className={`text-lg font-bold px-1 text-[#434349]`}
                        >
                          {transaction.amount}
                        </span>
                        <span className={`text-lg font-bold text-[#434349]`}>
                          {transaction.currency}
                        </span>
                      </p>
                      <div className="text-sm font-bold mt-1 text-[#AFAFB4]">
                        {transaction.date}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  );
}
