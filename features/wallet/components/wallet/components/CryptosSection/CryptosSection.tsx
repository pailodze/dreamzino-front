
"use client";

import CryptoSelectButton from "@/features/wallet/components/wallet/components/CryptoSelectButton/CryptoSelectButton";
import useWalletStore from "@/features/wallet/stores/wallet";
import { useCryptosSectionHook } from "@/features/wallet/components/wallet/components/CryptosSection/hooks/use-cryptos-section-hook/use-cryptos-section-hook";
import { useDragScroll } from "@/features/wallet/components/wallet/components/CryptosSection/hooks/use-drag-scroll/use-drag-scroll";
import { useState, useEffect, useRef } from "react";
import { Button } from "@heroui/button";
import Image from "next/image";
import { toKebabCase } from "@/lib/to-kebab-case";
import clsx from "clsx";
import DepositChevronRightIcon from "@/components/ui/icons/DepositChevronRightIcon";
import { motion, AnimatePresence } from "framer-motion";

const CryptosSection = () => {
  const { cryptos, selectedCryptoName } = useWalletStore();
  const { onClick } = useCryptosSectionHook();
  const { ref, isDragging } = useDragScroll<HTMLDivElement>();
  const [isExpanded, setIsExpanded] = useState(false);
  const selectedRef = useRef<HTMLDivElement>(null);

  const initialCryptos = cryptos.slice(0, 2);
  const previewCryptos = cryptos.slice(2, 5);

  // Auto-expand and scroll if selected crypto is in the expanded section
  useEffect(() => {
    if (!selectedCryptoName || cryptos.length === 0) return;
    const selectedIndex = cryptos.findIndex(c => c.name === selectedCryptoName);
    if (selectedIndex >= 2) {
      setIsExpanded(true);
      // Wait for layout to settle using double RAF then scroll
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          selectedRef.current?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        });
      });
    }
  }, [selectedCryptoName, cryptos]);

  const onSeeMoreClick = () => {
    setIsExpanded(true);
  };

  // Show skeleton while loading
  if (cryptos.length === 0) {
    return (
      <div className="flex items-center gap-1 h-8">
        <div className="w-16 h-8 rounded-full bg-elevation-dark animate-pulse" />
        <div className="w-16 h-8 rounded-full bg-elevation-dark animate-pulse" />
        <div className="w-20 h-8 rounded-full bg-elevation-dark animate-pulse" />
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={clsx(
        "flex items-center gap-1 min-h-8 max-w-full overflow-x-auto scrollbar-hide touch-pan-x flex-shrink-0",
        isDragging ? "cursor-grabbing select-none" : "cursor-grab"
      )}
    >
      {initialCryptos.map((crypto) => (
        <CryptoSelectButton
          onClick={() => onClick(crypto.name)}
          key={crypto.name}
          cryptoName={crypto.shortName}
          isActive={crypto.name === selectedCryptoName}
        />
      ))}

      <AnimatePresence mode="popLayout">
        {isExpanded &&
          cryptos.slice(2).map((crypto, idx) => (
            <motion.div
              key={crypto.name}
              ref={crypto.name === selectedCryptoName ? selectedRef : undefined}
              initial={{ opacity: 0, x: -20, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 500,
                damping: 30,
                delay: idx * 0.05,
              }}
              style={{ flexShrink: 0 }}
            >
              <CryptoSelectButton
                onClick={() => onClick(crypto.name)}
                cryptoName={crypto.shortName}
                isActive={crypto.name === selectedCryptoName}
              />
            </motion.div>
          ))}

        {!isExpanded && previewCryptos.length > 0 && (
          <motion.div
            key="more-button"
            exit={{ opacity: 0, scale: 0.8, x: -20 }}
            transition={{ duration: 0.2 }}
            className='flex-shrink-0'
          >
            <Button
              onPress={onSeeMoreClick}
              className="min-h-8 h-8 min-w-fit flex-shrink-0 flex items-center justify-center gap-1.5 p-1.5 rounded-full bg-elevation-dark"
            >
              <div className="w-[38.75px] h-[20px] relative">
                {previewCryptos.map((crypto, idx) => (
                  <Image
                    key={crypto.name}
                    className={clsx("absolute top-0 w-[20px] h-[20px]", {
                      "left-0": idx === 0,
                      "left-[10px]": idx === 1,
                      "left-[20px]": idx === 2,
                    })}
                    src={`/icons/crypto/${toKebabCase(crypto.name)}.svg`}
                    alt={crypto.name}
                    width={20}
                    height={20}
                  />
                ))}
              </div>
              <div className="flex items-center justify-center">
                <span className="font-gilroy font-semibold text-[12px] leading-[16px] text-text-secondary">
                  More
                </span>
                <DepositChevronRightIcon />
              </div>
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CryptosSection;
