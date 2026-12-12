"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CareersBackButton() {
  const router = useRouter();

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <div className="careers-return-row">
      <div className="careers-return-group">
        <button
          type="button"
          className="careers-crumb-btn"
          onClick={handleBack}
        >
          ← Back
        </button>
        <Link href="/" className="careers-crumb-btn">
          Home
        </Link>
      </div>
    </div>
  );
}
