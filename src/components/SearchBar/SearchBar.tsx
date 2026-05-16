"use client";

import { useState, useCallback, useRef, useEffect, memo } from "react";
import { getSearchHistory, clearSearchHistory } from "@/lib/storage";
import { useSearchSync } from "@/api/hooks/useSearchSync";
import styles from "./SearchBar.module.css";

function SearchBarComponent() {
  const {
    inputValue,
    setInputValue,
    handleSearch,
    clearSearch,
    inputRef,
  } = useSearchSync();

  const [showHistory, setShowHistory] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // ปิด dropdown เมื่อคลิกข้างนอก
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setShowHistory(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      handleSearch();
      setShowHistory(false);
    },
    [handleSearch]
  );

  const handleFocus = useCallback(() => {
    const h = getSearchHistory();
    setHistory(h);
    if (h.length > 0) setShowHistory(true);
  }, []);

  const handleClearHistory = useCallback(() => {
    clearSearchHistory();
    setHistory([]);
    setShowHistory(false);
  }, []);

  const handleHistoryClick = useCallback(
    (term: string) => {
      setInputValue(term);
      handleSearch(term);
      setShowHistory(false);
    },
    [setInputValue, handleSearch]
  );

  return (
    <div className={styles.wrapper} ref={wrapperRef}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.inputWrapper}>
          <svg
            className={styles.searchIcon}
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref={inputRef}
            id="pokemon-search-input"
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onFocus={handleFocus}
            placeholder="ค้นหา Pokémon ตามชื่อ... (เช่น Pikachu)"
            className={styles.input}
            autoComplete="off"
          />
          {inputValue && (
            <button
              type="button"
              className={styles.clearBtn}
              onClick={clearSearch}
              aria-label="ล้างค่าค้นหา"
            >
              ✕
            </button>
          )}
        </div>
        <button type="submit" className={styles.submitBtn} id="search-submit-btn">
          ค้นหา
        </button>
      </form>

      {showHistory && history.length > 0 && (
        <div className={styles.historyDropdown}>
          <div className={styles.historyHeader}>
            <span>ค้นหาล่าสุด</span>
            <button onClick={handleClearHistory} className={styles.clearHistoryBtn}>
              ล้างทั้งหมด
            </button>
          </div>
          {history.map((term, idx) => (
            <button
              key={idx}
              className={styles.historyItem}
              onClick={() => handleHistoryClick(term)}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              {term}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default memo(SearchBarComponent);
