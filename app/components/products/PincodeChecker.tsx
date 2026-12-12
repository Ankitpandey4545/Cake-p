"use client";

import { useState } from "react";
import { MapPin, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/app/components/common/Button";
import { toast } from "sonner";

export function PincodeChecker() {
  const [pincode, setPincode] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (pincode.length !== 6) {
      toast.error("Please enter a valid 6-digit Pincode.");
      return;
    }

    // Fake logic: 400 (Mumbai) aur 110 (Delhi) se start hone wale pincodes deliver hote hain
    if (pincode.startsWith("400") || pincode.startsWith("110") || pincode.startsWith("560")) {
      setStatus("success");
      toast.success("Great news! We deliver to your area.");
    } else {
      setStatus("error");
      toast.error("Sorry, we currently do not deliver to this pincode.");
    }
  };

  return (
    <div className="bg-cream-50 p-5 rounded-2xl border border-beige-200 my-6">
      <div className="flex items-center gap-2 mb-3">
        <MapPin className="w-5 h-5 text-pink-500" />
        <h3 className="font-semibold text-choco-900 text-sm">Check Delivery Availability</h3>
      </div>
      
      <form onSubmit={handleCheck} className="flex gap-2">
        <input
          type="text"
          placeholder="Enter 6-digit Pincode"
          value={pincode}
          onChange={(e) => {
            setPincode(e.target.value.replace(/\D/g, "").slice(0, 6));
            setStatus("idle");
          }}
          className="flex-1 p-2 border border-beige-200 rounded-lg focus:outline-none focus:border-pink-500 bg-cream-50 text-sm text-choco-900"
        />
        <Button type="submit" variant="outline" size="sm">Check</Button>
      </form>

      {status === "success" && (
        <p className="text-sm text-green-600 flex items-center gap-1 mt-3">
          <CheckCircle2 className="w-4 h-4" /> Yes, we deliver here in 2-4 hours!
        </p>
      )}
      {status === "error" && (
        <p className="text-sm text-red-500 flex items-center gap-1 mt-3">
          <XCircle className="w-4 h-4" /> Sorry, we don't deliver to this area yet.
        </p>
      )}
    </div>
  );
}