/**
 * useSearchSync Hook
 * 
 * ซิงค์ค่าการค้นหากับ URL query parameter
 * จัดการ state ของค้นหาและ navigation
 */
"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";

interface UseSearchSyncResult {
  searchTerm: string;
  inputValue: string;
  setInputValue: (value: string) => void;
  handleSearch: (term?: string) => void;
  clearSearch: () => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
}

export function useSearchSync(): UseSearchSyncResult {
  const router = useRouter();
  const searchParams = useSearchParams();
  const searchTerm = searchParams.get("search") || "";
  const [inputValue, setInputValue] = useState(searchTerm);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // ซิงค์ input กับการเปลี่ยนแปลง URL (เช่น คลิก evolution)
  useEffect(() => {
    setInputValue(searchParams.get("search") || "");
  }, [searchParams]);

  const handleSearch = useCallback(
    (term?: string) => {
      const value = (term ?? inputValue).trim().toLowerCase();
      if (value) {
        router.push(`/pokemon?search=${encodeURIComponent(value)}`);
      } else {
        router.push("/pokemon");
      }
    },
    [router, inputValue]
  );

  const clearSearch = useCallback(() => {
    setInputValue("");
    router.push("/pokemon");
    inputRef.current?.focus();
  }, [router]);

  return {
    searchTerm,
    inputValue,
    setInputValue,
    handleSearch,
    clearSearch,
    inputRef,
  };
}
