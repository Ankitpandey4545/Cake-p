"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Gift } from "lucide-react";
import { Button } from "@/app/components/common/Button";
import { useUIStore } from "@/app/store/uiStore";
import confetti from "canvas-confetti"; // Agar install nahi hai toh: npm install canvas-confetti
import { toast } from "sonner";

const prizes = [
  { label: "10% OFF", value: 10, color: "#F8C8D4" },
  { label: "Free Delivery", value: 100, color: "#F5E6D3" },
  { label: "Better Luck Next Time", value: 0, color: "#E5D5BE" },
  { label: "5% OFF", value: 5, color: "#FDF0F3" },
  { label: "15% OFF", value: 15, color: "#F8C8D4" },
  { label: "₹100 OFF", value: 100, color: "#F5E6D3" },
];

export function SpinWheel() {
  const { isSpinWheelOpen, openSpinWheel, closeSpinWheel, setWonDiscount } = useUIStore();
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [hasSpun, setHasSpun] = useState(false);
  const [wonPrize, setWonPrize] = useState<string | null>(null);

  // Popup automatically open after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!hasSpun) openSpinWheel();
    }, 3000);
    return () => clearTimeout(timer);
  }, [hasSpun, openSpinWheel]);

  const spinWheel = () => {
    if (isSpinning || hasSpun) return;
    
    setIsSpinning(true);
    
    // Random spin (minimum 5 full rotations + random angle)
    const randomDegree = Math.floor(Math.random() * 360);
    const totalRotation = 360 * 5 + randomDegree;
    
    setRotation(totalRotation);

    setTimeout(() => {
      setIsSpinning(false);
      setHasSpun(true);
      
      // Calculate which prize landed (approximate based on angle)
      const actualDegrees = totalRotation % 360;
      const prizeIndex = Math.floor(actualDegrees / (360 / prizes.length));
      const prize = prizes[prizes.length - 1 - prizeIndex];
      
      setWonPrize(prize.label);
      setWonDiscount(prize.value);
      
      if (prize.value > 0) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#E8829A', '#D4AF7A', '#2B1A12']
        });
        toast.success(`Congratulations! You won ${prize.label}`);
      } else {
        toast.info("Better luck next time!");
      }
    }, 4000); // 4 second animation
  };

  return (
    <AnimatePresence>
      {isSpinWheelOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSpinWheel}
            className="fixed inset-0 bg-choco-900/60 backdrop-blur-sm z-[60]"
          />
          
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-md bg-cream-50 rounded-[2rem] shadow-2xl z-[60] overflow-hidden border-4 border-pink-200"
          >
            <button 
              onClick={closeSpinWheel}
              className="absolute top-4 right-4 p-2 bg-cream-100 rounded-full text-choco-500 hover:text-choco-900 z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-8 text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Gift className="w-8 h-8 text-pink-500" />
              </div>
              
              <h2 className="font-display text-3xl text-choco-900 mb-2">Feeling Lucky?</h2>
              <p className="text-choco-600 text-sm mb-8">
                Spin the wheel and win a special discount on your first order!
              </p>

              {/* Wheel Container */}
              <div className="relative w-64 h-64 mx-auto mb-8">
                {/* Pointer */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 z-10 text-pink-500">
                  <div className="w-0 h-0 border-l-[15px] border-r-[15px] border-t-[30px] border-l-transparent border-r-transparent border-t-pink-500 drop-shadow-md" />
                </div>
                
                {/* Wheel */}
                <motion.div 
                  className="w-full h-full rounded-full border-4 border-choco-900 overflow-hidden relative shadow-lg"
                  animate={{ rotate: rotation }}
                  transition={{ duration: 4, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  {prizes.map((prize, index) => {
                    const angle = 360 / prizes.length;
                    const rotate = angle * index;
                    return (
                      <div 
                        key={index}
                        className="absolute top-0 left-1/2 w-1/2 h-full origin-left"
                        style={{ 
                          transform: `rotate(${rotate}deg)`,
                          backgroundColor: prize.color
                        }}
                      >
                        <span 
                          className="absolute top-1/2 left-1/2 -translate-y-1/2 -ml-4 text-xs font-bold text-choco-900 w-20 text-center"
                          style={{ transform: `rotate(${angle / 2}deg)` }}
                        >
                          {prize.label}
                        </span>
                      </div>
                    );
                  })}
                </motion.div>
              </div>

              {wonPrize ? (
                <div className="bg-green-50 border border-green-200 p-4 rounded-xl mb-6">
                  <p className="text-green-700 font-medium">You won: <span className="font-bold">{wonPrize}</span></p>
                  {wonPrize !== "Better Luck Next Time" && (
                    <p className="text-xs text-green-600 mt-1">Coupon: <span className="font-mono font-bold">LUCKY100</span></p>
                  )}
                </div>
              ) : (
                <Button 
                  onClick={spinWheel} 
                  disabled={isSpinning}
                  className="w-full h-12 text-lg"
                >
                  {isSpinning ? "Spinning..." : "Spin Now"}
                </Button>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}