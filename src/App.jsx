import React, { useState, useEffect } from 'react';
import Cartoon3DBook from './components/Cartoon3DBook';
import StoryboardPageRenderer, {
  StoryboardCoverLeft,
  StoryboardCoverRight,
} from './components/StoryboardPageRenderer';
import { STORYBOARD_PAGES } from './data/storyboardData';
import { Lock } from 'lucide-react';
import { playErrorSound } from './sound';

// Quiz gate mapping: quizPage -> first page of the next stage/chapter
const QUIZ_PAGE_GATES = [
  { quizPage: 5, unlockFromPage: 6, label: 'Bab 01 (Halaman 5)' },
  { quizPage: 10, unlockFromPage: 11, label: 'Bab 02 (Halaman 10)' },
  { quizPage: 15, unlockFromPage: 16, label: 'Bab 03 (Halaman 15)' },
  { quizPage: 20, unlockFromPage: 21, label: 'Bab 04 (Halaman 20)' },
  { quizPage: 25, unlockFromPage: 26, label: 'Bab 05 (Halaman 25)' },
  { quizPage: 29, unlockFromPage: 30, label: 'Evaluasi Akhir (Halaman 29)' },
];

export default function App() {
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [completedQuizzes, setCompletedQuizzes] = useState({});
  const [lockNotice, setLockNotice] = useState(null);
  const TOTAL_SPREADS = 16; // Spread 0 (Cover & Menu) + 15 Spreads (Pages 1 to 30)

  // Auto-hide lock notification banner
  useEffect(() => {
    if (!lockNotice) return;
    const timer = setTimeout(() => setLockNotice(null), 3200);
    return () => clearTimeout(timer);
  }, [lockNotice]);

  // Mark a quiz page as submitted (whether right or wrong)
  const handleQuizSubmitted = (quizPageNumber) => {
    setCompletedQuizzes((prev) => {
      if (prev[quizPageNumber]) return prev;
      return { ...prev, [quizPageNumber]: true };
    });
    setLockNotice(null);
  };

  // Check which quiz blocks entering a given page number
  const getBlockingQuizForPage = (targetPage) => {
    for (const gate of QUIZ_PAGE_GATES) {
      if (targetPage >= gate.unlockFromPage && !completedQuizzes[gate.quizPage]) {
        return gate;
      }
    }
    return null;
  };

  // Check which quiz blocks advancing past a given spread on Desktop
  const getBlockingQuizForSpread = (targetSpreadIdx) => {
    if (targetSpreadIdx <= spreadIndex) return null;
    // Spread 1..15 -> left page = (idx - 1)*2 + 1
    // On desktop, spreads 3 (5&6), 8 (15&16), 13 (25&26) show the quiz on the left and next cover on the right.
    // Advancing to spread 4 (7&8), 6 (11&12), 9 (17&18), 11 (21&22), 14 (27&28) enters the next chapter's content.
    const desktopGates = [
      { quizPage: 5, blockedFromSpread: 4, label: 'Bab 01 (Halaman 5)' },
      { quizPage: 10, blockedFromSpread: 6, label: 'Bab 02 (Halaman 10)' },
      { quizPage: 15, blockedFromSpread: 9, label: 'Bab 03 (Halaman 15)' },
      { quizPage: 20, blockedFromSpread: 11, label: 'Bab 04 (Halaman 20)' },
      { quizPage: 25, blockedFromSpread: 14, label: 'Bab 05 (Halaman 25)' },
    ];
    for (const gate of desktopGates) {
      if (targetSpreadIdx >= gate.blockedFromSpread && !completedQuizzes[gate.quizPage]) {
        return gate;
      }
    }
    return null;
  };

  const triggerLockNotice = (gate) => {
    playErrorSound();
    setLockNotice(
      `Kerjakan & kirim kuis di ${gate.label} terlebih dahulu (benar atau salah) untuk melanjutkan ke tahap berikutnya!`
    );
  };

  // Jump to any spread (with quiz gate check when moving forward)
  const goToSpread = (idx) => {
    if (idx < 0 || idx >= TOTAL_SPREADS) return;
    const blockingGate = getBlockingQuizForSpread(idx);
    if (blockingGate) {
      triggerLockNotice(blockingGate);
      return;
    }
    setSpreadIndex(idx);
  };

  // Jump to any page number (1 to 30) from Menu or Modal
  const goToPage = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= 30) {
      const blockingGate = getBlockingQuizForPage(pageNumber);
      if (blockingGate) {
        triggerLockNotice(blockingGate);
        return;
      }
      const targetSpread = Math.ceil(pageNumber / 2);
      setSpreadIndex(targetSpread);
    } else {
      setSpreadIndex(0);
    }
  };

  // Check if a specific page's next step is blocked (for Mobile single-page navigation)
  const isPageAdvanceBlocked = (currentPageNum) => {
    if (
      [5, 10, 15, 20, 25, 29].includes(currentPageNum) &&
      !completedQuizzes[currentPageNum]
    ) {
      return QUIZ_PAGE_GATES.find((g) => g.quizPage === currentPageNum) || null;
    }
    return null;
  };

  const desktopNextGate = getBlockingQuizForSpread(spreadIndex + 1);

  // Get spread contents based on spreadIndex
  const getSpreadContents = (idx) => {
    if (idx === 0) {
      return {
        left: <StoryboardCoverLeft onStart={() => goToSpread(1)} />,
        right: (
          <StoryboardCoverRight
            onSelectPage={goToPage}
            completedQuizzes={completedQuizzes}
          />
        ),
      };
    }

    // Spread 1..15 maps to Pages 1..30
    const leftPageNum = (idx - 1) * 2 + 1;
    const rightPageNum = (idx - 1) * 2 + 2;

    const leftData = STORYBOARD_PAGES.find((p) => p.pageNumber === leftPageNum);
    const rightData = STORYBOARD_PAGES.find((p) => p.pageNumber === rightPageNum);

    return {
      left: (
        <StoryboardPageRenderer
          pageData={leftData}
          onNextPage={() => goToSpread(idx + 1)}
          onNavigatePage={goToPage}
          onQuizSubmitted={handleQuizSubmitted}
          completedQuizzes={completedQuizzes}
        />
      ),
      right: (
        <StoryboardPageRenderer
          pageData={rightData}
          onNextPage={() => goToSpread(idx + 1)}
          onNavigatePage={goToPage}
          onQuizSubmitted={handleQuizSubmitted}
          completedQuizzes={completedQuizzes}
        />
      ),
    };
  };

  const current = getSpreadContents(spreadIndex);
  const nextSpread = spreadIndex + 1 < TOTAL_SPREADS ? getSpreadContents(spreadIndex + 1) : null;
  const prevSpread = spreadIndex > 0 ? getSpreadContents(spreadIndex - 1) : null;

  return (
    <div className="w-full min-h-[100dvh] h-[100dvh] cartoon-room-bg flex items-center justify-center overflow-hidden p-1 sm:p-2.5 md:p-4 select-none relative">
      {/* Lock Notification Toast */}
      {lockNotice && (
        <div className="fixed top-3 left-1/2 -translate-x-1/2 z-[9999] max-w-md w-[92%] bg-slate-900 text-white px-4 py-2.5 rounded-2xl border-2 border-amber-400 shadow-2xl flex items-center gap-2.5 animate-in fade-in slide-in-from-top-3 duration-200">
          <span className="w-7 h-7 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shrink-0">
            <Lock size={14} />
          </span>
          <p className="text-[11px] sm:text-xs font-bold leading-snug text-amber-100">
            {lockNotice}
          </p>
        </div>
      )}

      {/* 
        NO TOPBAR, NO NAVBAR, NOTHING DISTRACTING!
        Only the 3D Interactive E-Modul Book lying open in the center of the screen.
      */}
      <Cartoon3DBook
        spreadIndex={spreadIndex}
        totalSpreads={TOTAL_SPREADS}
        onSpreadChange={setSpreadIndex}
        canTurnNext={!desktopNextGate}
        onBlockedNext={() => {
          if (desktopNextGate) triggerLockNotice(desktopNextGate);
        }}
        isMobileAdvanceBlocked={(side) => {
          if (spreadIndex === 0) return false;
          const pageNum =
            side === 'left' ? (spreadIndex - 1) * 2 + 1 : (spreadIndex - 1) * 2 + 2;
          const gate = isPageAdvanceBlocked(pageNum);
          if (gate) {
            triggerLockNotice(gate);
            return true;
          }
          return false;
        }}
        leftContent={current.left}
        rightContent={current.right}
        nextLeftContent={nextSpread?.left}
        nextRightContent={nextSpread?.right}
        prevLeftContent={prevSpread?.left}
        prevRightContent={prevSpread?.right}
      />
    </div>
  );
}
