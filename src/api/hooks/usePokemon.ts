/**
 * usePokemon Hook
 * 
 * Custom hook สำหรับดึงข้อมูล Pokemon:
 * - ใช้ Apollo GraphQL query แบบ cache-first
 * - มี localStorage เป็น fallback สำหรับ offline
 * - บันทึกประวัติการค้นหา
 * - จัดการสถานะ loading / error / data
 */
"use client";

import { useEffect, useMemo } from "react";
import { useQuery } from "@apollo/client/react";
import { GET_POKEMON } from "@/api/graphql/queries";
import type { GetPokemonData, GetPokemonVars } from "@/api/graphql/types";
import {
  getCachedPokemon,
  setCachedPokemon,
  addSearchHistory,
} from "@/lib/storage";

interface UsePokemonResult {
  pokemon: GetPokemonData["pokemon"];
  loading: boolean;
  error: string | null;
  isOfflineData: boolean;
}

export function usePokemon(searchTerm: string): UsePokemonResult {
  const normalizedTerm = searchTerm.trim().toLowerCase();

  // ตรวจสอบ localStorage สำหรับ offline fallback
  const offlineData = useMemo(() => {
    if (!normalizedTerm) return null;
    return getCachedPokemon(normalizedTerm) as GetPokemonData | null;
  }, [normalizedTerm]);

  const { data, loading, error } = useQuery<GetPokemonData, GetPokemonVars>(
    GET_POKEMON,
    {
      variables: { name: normalizedTerm },
      skip: !normalizedTerm,
      fetchPolicy: "cache-first",
      notifyOnNetworkStatusChange: true,
    }
  );

  // บันทึกลง localStorage สำหรับใช้งาน offline และอัปเดตประวัติการค้นหา
  useEffect(() => {
    if (normalizedTerm && data?.pokemon) {
      addSearchHistory(normalizedTerm);
      setCachedPokemon(normalizedTerm, data);
    }
  }, [normalizedTerm, data]);

  const pokemon = data?.pokemon ?? offlineData?.pokemon ?? null;
  const isOfflineData = !data?.pokemon && !!offlineData?.pokemon;

  return {
    pokemon,
    loading: loading && !offlineData,
    error: error && !offlineData ? error.message : null,
    isOfflineData,
  };
}
