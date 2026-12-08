# Source and content inventory

Static inventory of named function declarations, exported arrow bindings, and top-level class declarations in the supplied JavaScript. This is a source index, not a runtime call graph. Anonymous callbacks and object methods are not exhaustively enumerated. Line numbers refer to the inspected original files.

## app-main.js

 | Line | Function |
|---:|---|
| 54 | `initApp` |
| 129 | `loadTileModules` |
| 143 | `initAdditionalSystems` |
| 162 | `createDialogueAudioPlayer` |
| 167 | `resetButton` |
| 238 | `printDevCommands` |
| 262 | `reset` |
| 279 | `getLoadingOverlay` |
| 286 | `showLoading` |
| 291 | `hideLoading` |

## components/activity-context-card.js

 | Line | Function |
|---:|---|
| 79 | `injectActivityCardCSS` |
| 273 | `showActivityContextCard` |
| 333 | `dismiss` |
| 364 | `getActivityMetadata` |

## components/button.js

 | Line | Function |
|---:|---|
| 37 | `createButton` |
| 97 | `createPrimaryButton` |
| 108 | `createSecondaryButton` |
| 119 | `createSuccessButton` |
| 130 | `createDangerButton` |
| 141 | `createNavButton` |
| 160 | `createTileNavButton` |
| 175 | `createBackButton` |
| 205 | `addRippleEffect` |
| 242 | `createButtonGroup` |
| 265 | `createActionButtons` |
| 291 | `createIconButton` |
| 316 | `createPlayButton` |

## components/class-profile.js

 | Line | Function |
|---:|---|
| 115 | `generateId` |
| 123 | `loadAllClasses` |
| 142 | `migrateLegacyData` |
| 165 | `ensureStudentFields` |
| 179 | `saveAll` |
| 187 | `debouncedSave` |
| 195 | `showSaveIndicator` |
| 207 | `createNewClass` |
| 231 | `deleteClass` |
| 243 | `duplicateClass` |
| 262 | `switchToClass` |
| 274 | `createStudent` |
| 307 | `updateStudent` |
| 316 | `deleteStudent` |
| 326 | `getStudent` |
| 334 | `syncProgressToStudent` |
| 363 | `markAttendance` |
| 375 | `getClassAnalytics` |
| 418 | `getStudentProgress` |
| 442 | `renderClassesHub` |
| 520 | `attachHubListeners` |
| 594 | `renderRosterTab` |
| 661 | `renderStudentDetail` |
| 752 | `renderAnalyticsTab` |
| 807 | `renderSettingsTab` |
| 863 | `createPanelDOM` |
| 910 | `renderView` |
| 974 | `attachRosterListeners` |
| 1047 | `saveStudentFromForm` |
| 1067 | `attachSettingsListeners` |
| 1117 | `downloadBlob` |
| 1126 | `exportCSV` |
| 1145 | `openClassProfile` |
| 1168 | `closeClassProfile` |
| 1176 | `isClassProfileOpen` |
| 1180 | `initClassProfile` |
| 1199 | `getClassData` |
| 1203 | `getActiveStudentId` |
| 1207 | `setActiveStudent` |

## components/dialogue-settings-panel.js

 | Line | Function |
|---:|---|
| 30 | `createDialogueSettingsPanel` |
| 130 | `togglePanel` |
| 146 | `updateModeButtons` |
| 154 | `updateVanishButtons` |
| 163 | `setVanishVisible` |

## components/feature-coach-mark.js

 | Line | Function |
|---:|---|
| 20 | `hasBeenSeen` |
| 30 | `markSeen` |
| 57 | `showCoachMark` |

## components/instruction-banner.js

 | Line | Function |
|---:|---|
| 22 | `injectBannerCSS` |
| 145 | `isCollapsed` |
| 152 | `setCollapsed` |
| 172 | `createInstructionBanner` |
| 252 | `readAloud` |

## components/language-selector.js

 | Line | Function |
|---:|---|
| 11 | `showLanguageSelector` |

## components/loading-spinner.js

 | Line | Function |
|---:|---|
| 16 | `createLoadingSpinner` |
| 36 | `createLoadingOverlay` |

## components/mission-briefing.js

 | Line | Function |
|---:|---|
| 28 | `extractDialogueChunks` |
| 81 | `showMissionBriefing` |
| 156 | `renderExercise` |
| 201 | `setupDragAndDrop` |
| 278 | `updateCheckButton` |
| 359 | `cleanup` |
| 367 | `handleKeydown` |

## components/xp-display.js

 | Line | Function |
|---:|---|
| 332 | `injectXPCSS` |
| 351 | `mountXPDisplay` |
| 400 | `getBadgeHTML` |
| 427 | `getPanelHTML` |
| 468 | `togglePanel` |
| 483 | `updateXPDisplay` |
| 492 | `handleXPGain` |
| 520 | `handleLevelUp` |
| 557 | `hideXPDisplay` |
| 567 | `showXPDisplay` |
| 577 | `unmountXPDisplay` |

## core/badge-catalog.js

 | Line | Function |
|---:|---|
| 248 | `checkBadges` |
| 271 | `getBadge` |
| 280 | `getBadgesByCategory` |
| 289 | `getTierClass` |
| 298 | `injectNotifCSS` |
| 373 | `showBadgeNotification` |

## core/classroom-mode.js

 | Line | Function |
|---:|---|
| 46 | `initClassroomMode` |
| 67 | `saveClassroomState` |
| 77 | `injectClassroomCSS` |
| 208 | `buildClassroomSection` |
| 314 | `createToggleRow` |
| 338 | `getClassroomState` |
| 342 | `getPaceMultiplier` |

## core/curriculum-loader.js

 | Line | Function |
|---:|---|
| 18 | `runSchemaValidation` |
| 84 | `detectAvailableUnits` |
| 177 | `setActiveUnit` |
| 494 | `_backfillFunctionData` |
| 533 | `hideLoading` |
| 543 | `getActiveCurriculum` |
| 547 | `getCurrentUnitId` |
| 551 | `getMissingKeys` |
| 555 | `mergeMissingKeys` |
| 562 | `getUnit` |
| 569 | `getUnitLessonIds` |
| 573 | `getCurrentLesson` |
| 578 | `getVocab` |
| 582 | `getAudioEntry` |
| 599 | `getMission` |
| 607 | `getDialogues` |
| 616 | `getDialogue` |
| 624 | `getContrastiveTurns` |
| 633 | `getContrastiveTurnsForLesson` |
| 642 | `getGrammarFocus` |
| 652 | `getMissionStageForLesson` |
| 686 | `getUnitDisplayName` |
| 703 | `getFriendlyLessonName` |

## core/helpers.js

 | Line | Function |
|---:|---|
| 28 | `normalizeText` |
| 42 | `compareAnswers` |
| 51 | `fuzzyCompare` |
| 72 | `levenshteinDistance` |
| 110 | `detectCommonErrors` |
| 162 | `evaluateTextAnswer` |
| 196 | `evaluateMultipleChoice` |
| 211 | `evaluateReorder` |
| 230 | `evaluateGapFill` |
| 259 | `evaluateMasterOutput` |
| 309 | `shuffle` |
| 321 | `pickRandom` |
| 329 | `pickOne` |

## core/navigation.js

 | Line | Function |
|---:|---|
| 49 | `getCurrentLessonIdInternal` |
| 50 | `getCurrentStateInternal` |
| 62 | `initNavigation` |
| 82 | `injectModernWrapper` |
| 150 | `setState` |
| 177 | `transitionToTile` |
| 205 | `setCurrentLesson` |
| 226 | `getCurrentState` |
| 230 | `getCurrentLessonId` |
| 242 | `flushRender` |
| 247 | `doRender` |
| 345 | `render` |
| 355 | `renderIntegrationLesson` |
| 383 | `getTileContainer` |
| 387 | `clearTileContainer` |
| 410 | `createProgressBar` |
| 468 | `createBackButton` |
| 493 | `updateDebug` |
| 502 | `resetSessionScore` |
| 506 | `awardPoints` |
| 511 | `addMaxScore` |
| 516 | `getSessionScore` |
| 528 | `markLessonCompleted` |
| 532 | `markUnitCompleted` |
| 536 | `isLessonCompleted` |
| 540 | `isUnitCompleted` |
| 544 | `getCompletedLessons` |
| 548 | `getCompletedUnits` |
| 556 | `setLastMasterPassed` |
| 557 | `getLastMasterPassed` |

## core/teacher-mode.js

 | Line | Function |
|---:|---|
| 54 | `initTeacherMode` |
| 149 | `toggleTeacherMode` |
| 153 | `setTeacherMode` |
| 186 | `getTeacherMode` |
| 190 | `getDevBypassGates` |
| 194 | `setDevBypassGates` |
| 219 | `goToTile` |
| 255 | `goToLesson` |
| 287 | `goToUnit` |
| 325 | `showUnits` |
| 338 | `showLessons` |
| 350 | `showTiles` |
| 361 | `updateTeacherPanelUI` |

## core/ui-builders.js

 | Line | Function |
|---:|---|
| 38 | `buildUnitSelectorUI` |
| 100 | `getUnitDisplayTopic` |
| 121 | `buildLessonSelectorUI` |
| 191 | `createButton` |

## core/uz-instructions.js

 | Line | Function |
|---:|---|
| 44 | `getInstructionForTile` |
| 69 | `getAllInstructions` |

## features/scoring.js

 | Line | Function |
|---:|---|
| 36 | `resetSessionScore` |
| 47 | `awardPoints` |
| 65 | `addMaxScore` |
| 75 | `getSessionScore` |
| 83 | `getMaxScore` |
| 91 | `getScorePercentage` |
| 99 | `getTileScores` |
| 110 | `updateScoreDisplay` |
| 135 | `showPointsAnimation` |
| 165 | `saveScoreToHistory` |
| 202 | `getScoreHistory` |
| 212 | `getBestScore` |
| 226 | `getAverageScore` |
| 239 | `getImprovementTrend` |

## features/touch-handler.js

 | Line | Function |
|---:|---|
| 39 | `handleTouchStart` |
| 53 | `handleTouchMove` |
| 72 | `handleTouchEnd` |
| 97 | `handleTouchCancel` |
| 110 | `isScrollableElement` |
| 142 | `isTouchActive` |
| 151 | `getTouchDistance` |
| 163 | `isValidTap` |
| 178 | `initTouchHandler` |
| 197 | `destroyTouchHandler` |
| 217 | `setupTouchOptimizations` |

## features/ui-redesign.js

 | Line | Function |
|---:|---|
| 32 | `restructureLayout` |
| 129 | `buildSidebarNavigation` |
| 235 | `getUnitIcon` |
| 244 | `createProgressRing` |
| 261 | `calculateUnitProgress` |
| 272 | `createLessonDrawer` |
| 340 | `getSelectorButtons` |
| 346 | `isUnitUnlocked` |
| 359 | `enhanceProgressBar` |
| 407 | `enhanceTopBar` |
| 461 | `getScoreFromDom` |
| 471 | `wrapInstructionText` |
| 514 | `enhanceButtons` |
| 591 | `addContentTransitions` |
| 608 | `addStepMetadata` |
| 650 | `initUIRedesign` |
| 704 | `wireBottomNav` |
| 735 | `observeContentChanges` |
| 743 | `runEnhancements` |

## features/vocab-card-renderer.js

 | Line | Function |
|---:|---|
| 54 | `renderVocabModal` |
| 150 | `attemptAdvance` |
| 170 | `markStageComplete` |
| 180 | `showGateMessage` |
| 190 | `renderStagedModalContent` |
| 255 | `goToNextStage` |
| 261 | `goToPrevStage` |
| 267 | `renderCurrentStage` |
| 331 | `renderStageContent` |
| 377 | `replaceModalWithDialogueView` |
| 396 | `closeVocabModal` |
| 425 | `markVocabComplete` |
| 445 | `completeAndCloseCard` |
| 479 | `renderMicroReview` |
| 535 | `startSessionForLine` |

## features/vocab-card-state.js

 | Line | Function |
|---:|---|
| 29 | `loadProgress` |
| 44 | `saveProgress` |
| 56 | `markCompleted` |
| 73 | `resetSessionCount` |
| 83 | `isCompleted` |
| 92 | `getCompletedCount` |
| 107 | `isLessonComplete` |
| 117 | `getCompletedCards` |
| 130 | `findCard` |
| 172 | `setSlideIndex` |
| 175 | `setCurrentCard` |
| 178 | `setExerciseCompleted` |
| 189 | `triggerBubbleUnlock` |
| 218 | `getUnlockedBubbles` |
| 232 | `isBubbleUnlocked` |

## features/vocab-exercises.js

 | Line | Function |
|---:|---|
| 31 | `renderScratchSentence` |
| 55 | `renderTrapExercise` |
| 105 | `renderScratchExercise` |

## features/vocab-slide-adapters.js

 | Line | Function |
|---:|---|
| 45 | `adapt4ActFormat` |

## features/vocab-stages/discovery.js

 | Line | Function |
|---:|---|
| 10 | `renderDiscoveryStage` |
| 103 | `renderGrammarDiscovery` |

## features/vocab-stages/drill.js

 | Line | Function |
|---:|---|
| 11 | `renderPracticeStage` |
| 54 | `renderDrillItem` |
| 78 | `renderDrillWordBank` |
| 136 | `updateAnswerSlots` |
| 183 | `renderDrillMCQ` |
| 265 | `advanceAfterDelay` |
| 287 | `renderAnchorReference` |
| 307 | `pickDistractorWords` |

## features/vocab-stages/exercise.js

 | Line | Function |
|---:|---|
| 12 | `renderExerciseStage` |
| 56 | `renderFunctionSortExercise` |
| 126 | `renderChunkJumbleExercise` |
| 176 | `updateJumbleAnswer` |

## features/vocab-stages/personalization.js

 | Line | Function |
|---:|---|
| 11 | `renderPersonalizationStage` |

## features/vocab-stages/presentation.js

 | Line | Function |
|---:|---|
| 11 | `renderPresentationStage` |
| 64 | `renderGrammarTable` |
| 124 | `renderDialogueViewer` |
| 170 | `getDialogueForCard` |
| 182 | `highlightTargetWord` |
| 189 | `renderDialogueTakeoverView` |
| 236 | `renderAudioButton` |
| 274 | `renderHybridAnswer` |
| 278 | `renderSyntaxScaffold` |
| 309 | `animatePolarityQuestion` |
| 325 | `type` |

## features/vocab-stages/production.js

 | Line | Function |
|---:|---|
| 14 | `renderProductionStage` |
| 109 | `updateDropzone` |
| 200 | `showTrapMCQ` |

## games/pos-speed-game.js

 | Line | Function |
|---:|---|
| 61 | `mapPosToCategory` |
| 100 | `heuristicCategory` |
| 145 | `buildPosLookupFromLesson` |
| 171 | `getCategoryForWord` |
| 632 | `openPOSSpeedGameModal` |

## i18n/index.js

 | Line | Function |
|---:|---|
| 67 | `getLocale` |
| 75 | `getAvailableLocales` |
| 86 | `getDirection` |
| 97 | `getLocaleCoverage` |
| 118 | `interpolate` |
| 139 | `t` |
| 163 | `uz` |
| 173 | `en` |
| 189 | `uzEl` |
| 204 | `uzify` |
| 218 | `uzBtn` |
| 247 | `randomPraise` |

## state/app-state.js

 | Line | Function |
|---:|---|
| 138 | `subscribe` |
| 149 | `notify` |
| 167 | `setTile` |
| 182 | `setLesson` |
| 204 | `setUnit` |
| 215 | `resetIntegrationState` |
| 226 | `getIntegrationState` |
| 234 | `setIntegrationState` |
| 249 | `setGate` |
| 263 | `getGate` |
| 271 | `completeVocab` |
| 281 | `isVocabComplete` |
| 289 | `markPOSGameShown` |
| 299 | `isPOSGameShown` |
| 307 | `completeLesson` |
| 321 | `completeUnit` |
| 332 | `awardPoints` |
| 350 | `addMaxScore` |
| 359 | `resetSessionScore` |
| 372 | `toggleTeacherMode` |
| 388 | `toggleDevBypass` |
| 408 | `setLanguageDisplay` |
| 426 | `getLanguageDisplay` |
| 434 | `toggleActivityCards` |
| 444 | `shouldShowActivityCards` |
| 465 | `awardXP` |
| 508 | `getXPProgress` |
| 526 | `updateStreak` |
| 559 | `awardBadge` |
| 575 | `hasBadge` |
| 583 | `setCurriculum` |
| 599 | `cacheVocabData` |
| 608 | `getCachedVocab` |
| 620 | `persistState` |
| 658 | `hydrateState` |
| 699 | `resetState` |
| 742 | `getNavigation` |
| 750 | `getSession` |
| 758 | `getCurrentTile` |
| 766 | `getCurrentLessonId` |
| 774 | `getCurrentUnitId` |
| 782 | `getAvailableUnits` |
| 790 | `setAvailableUnits` |
| 800 | `isTeacherMode` |
| 808 | `getScorePercentage` |
| 822 | `addMistake` |
| 834 | `getMistakes` |
| 842 | `getStreak` |
| 850 | `getXP` |
| 858 | `getLevel` |
| 866 | `getCurriculum` |
| 874 | `getCompletedLessons` |
| 882 | `getCompletedVocab` |
| 902 | `isFeatureUnlocked` |
| 913 | `unlockFeature` |
| 927 | `getUnlockedFeatures` |
| 938 | `checkFeatureUnlocks` |
| 971 | `recordPracticeDay` |
| 990 | `getPracticeDaysThisWeek` |
| 1005 | `incrementStagesCompleted` |
| 1015 | `getStagesCompleted` |
| 1024 | `getSessionPercentage` |

## tiles/bridge-card.js

 | Line | Function |
|---:|---|
| 15 | `mount` |
| 37 | `unmount` |
| 45 | `render` |
| 89 | `renderIntro` |
| 117 | `renderRecall` |
| 200 | `renderChallenge` |
| 285 | `renderAnchor` |
| 322 | `renderDone` |

## tiles/dialogue-practice-tile.js

 | Line | Function |
|---:|---|
| 24 | `render` |
| 33 | `getCurrentUnitId` |
| 40 | `getDialogueAudioPlayer` |
| 47 | `translateToNaturalUzbek` |
| 62 | `highlightGrammarTokens` |
| 97 | `renderDialogueTile` |
| 241 | `renderDialogueUzbekTile` |

## tiles/dialogue-tile.js

 | Line | Function |
|---:|---|
| 51 | `getMasteryState` |
| 57 | `setLineMastered` |
| 64 | `isLineMastered` |
| 75 | `getVanishMode` |
| 79 | `setVanishMode` |
| 87 | `injectDialogueCSS` |
| 101 | `applyGrammarFlood` |
| 148 | `renderContrastiveTurns` |
| 195 | `showDiscoveryPopup` |
| 214 | `setActiveStep` |
| 231 | `renderStep1` |
| 276 | `renderStep2` |
| 380 | `renderStep3` |
| 422 | `finishPopup` |
| 482 | `renderHighlightText` |
| 510 | `renderLessonDialogueTile` |
| 660 | `updateDialogueMode` |
| 679 | `playDialogueAudio` |
| 719 | `updateLanguageDisplay` |
| 1235 | `getOrCreateChunkTooltip` |
| 1647 | `pickG2FocusWord` |
| 1692 | `buildG2GapSentence` |
| 1702 | `pickG2Distractors` |
| 1750 | `injectG2CSS` |
| 1756 | `startThinkingPressure` |
| 1987 | `computeFuzzySimilarity` |
| 2012 | `injectG4CSS` |
| 2028 | `injectRepracticeCSS` |
| 2047 | `renderDialogueRepractice` |
| 2071 | `renderStage` |
| 2351 | `_autoGenerateComprehensionCheck` |

## tiles/done-tile.js

 | Line | Function |
|---:|---|
| 49 | `renderDoneTile` |
| 559 | `completeReview` |
| 580 | `showWrongFeedback` |
| 754 | `_pickReviewItem` |
| 811 | `renderBonusChallenge` |
| 897 | `_renderNavigationButtons` |
| 962 | `_renderRetryFlow` |
| 983 | `updateProgress` |
| 989 | `showNextRetry` |

## tiles/grammar-tool-card.js

 | Line | Function |
|---:|---|
| 81 | `mount` |
| 101 | `unmount` |
| 112 | `render` |
| 167 | `buildStepIndicator` |
| 193 | `showExitConfirmation` |
| 219 | `renderIntro` |
| 268 | `renderExamples` |
| 306 | `highlightTarget` |
| 321 | `renderMCQ` |
| 420 | `renderBubbleArrange` |
| 576 | `renderFreeType` |
| 685 | `renderDone` |
| 721 | `getTimelineVisual` |
| 794 | `shuffleWithDistance` |
| 807 | `playFeedbackSound` |

## tiles/home-dashboard.js

 | Line | Function |
|---:|---|
| 35 | `tOrNull` |
| 43 | `svgRing` |
| 61 | `getLocalStreak` |
| 65 | `getLocalXP` |
| 69 | `getLocalLevel` |
| 73 | `getMasteryPercent` |
| 82 | `getLocalCompletedLessons` |
| 86 | `getLocalUnitId` |
| 90 | `getLocalLessonId` |
| 96 | `getLocalCurriculum` |
| 100 | `getUnitLessons` |
| 108 | `isLessonUnlocked` |
| 135 | `getUnitMeta` |
| 143 | `getLessonLabel` |
| 156 | `startLesson` |
| 180 | `renderCanDoChecklist` |
| 204 | `renderHomeDashboard` |
| 335 | `unmountHomeDashboard` |
| 353 | `renderPathwayNodes` |

## tiles/intro-tile.js

 | Line | Function |
|---:|---|
| 31 | `getWarmUpItems` |
| 101 | `renderIntroTile` |

## tiles/quick-recall-tile.js

 | Line | Function |
|---:|---|
| 38 | `getRecallItems` |
| 97 | `_routeFromQuickRecall` |
| 121 | `renderQuickRecallTile` |
| 195 | `evaluate` |

## tiles/tile-registry.js

 | Line | Function |
|---:|---|
| 37 | `registerTile` |
| 50 | `registerSimpleTile` |
| 70 | `mountTile` |
| 103 | `unmountActive` |
| 118 | `getActiveTile` |
| 127 | `hasTile` |
| 135 | `getRegisteredTiles` |

## tiles/tile-utils.js

 | Line | Function |
|---:|---|
| 41 | `getTileContainer` |
| 48 | `clearTileContainer` |
| 59 | `createTileTitle` |
| 71 | `appendChildren` |
| 87 | `resolveUIData` |
| 96 | `mergeMissingKeys` |
| 108 | `getCurrentLessonId` |
| 122 | `createButton` |
| 141 | `getVocabForLesson` |
| 165 | `awardPoints` |
| 174 | `awardXP` |
| 184 | `addMaxScore` |
| 199 | `getStates` |
| 214 | `getCurrentUnitId` |

## tiles/vocab-tile.js

 | Line | Function |
|---:|---|
| 52 | `getActualLessonVocabIds` |
| 85 | `findDuplicates` |
| 96 | `compareIdSets` |
| 104 | `auditVocabTileSources` |
| 148 | `renderVocabTile` |
| 307 | `cleanupModals` |
| 329 | `createSectionHeader` |
| 349 | `highlightTargetInBubble` |
| 356 | `createDialogueBubble` |
| 412 | `createCompletedChip` |
| 430 | `createVocabCard` |
| 511 | `setupCardInteraction` |
| 583 | `addSRSBadge` |
| 615 | `createVocabNextButton` |
| 665 | `handleIncompleteVocab` |
| 706 | `setupRefreshHook` |
| 742 | `getUnlockedBubblesSet` |
| 762 | `getCardsForLineByText` |
| 792 | `getCardsForLine` |
| 807 | `renderSandwichDialogueTile` |
| 1011 | `renderDialogueFirstSection` |

## utils/array.js

 | Line | Function |
|---:|---|
| 21 | `shuffleArray` |

## utils/audio.js

 | Line | Function |
|---:|---|
| 37 | `getAudioContext` |
| 63 | `playSound` |
| 94 | `playCorrectSound` |
| 101 | `playWrongSound` |
| 108 | `playCompleteSound` |
| 115 | `playClickSound` |
| 122 | `playStreak3Sound` |
| 129 | `playStreak6Sound` |
| 137 | `initAudio` |
| 150 | `isSpeechAvailable` |
| 164 | `speak` |
| 189 | `stopSpeech` |

## utils/dom.js

 | Line | Function |
|---:|---|
| 16 | `getElementById` |
| 27 | `createElement` |
| 64 | `createFragment` |
| 78 | `clearElement` |
| 90 | `addClass` |
| 100 | `removeClass` |
| 112 | `toggleClass` |
| 123 | `hasClass` |
| 133 | `showElement` |
| 142 | `hideElement` |
| 153 | `$` |
| 163 | `$$` |
| 172 | `setStyles` |
| 185 | `getStyle` |
| 195 | `scrollIntoView` |
| 205 | `isInViewport` |
| 224 | `on` |
| 239 | `delegate` |
| 257 | `ready` |
| 277 | `escapeHtml` |
| 289 | `escapeRegex` |

## utils/fuzzy.js

 | Line | Function |
|---:|---|
| 65 | `expandContractions` |
| 86 | `fuzzyMatch` |

## utils/language-display.js

 | Line | Function |
|---:|---|
| 25 | `getMasteredKeys` |
| 38 | `markAsMastered` |
| 56 | `isMastered` |
| 76 | `getChunkDisplayMode` |
| 98 | `getDisplayClasses` |
| 119 | `renderChunk` |
| 227 | `injectLanguageDisplayCSS` |

## utils/language.js

 | Line | Function |
|---:|---|
| 33 | `getCurrentLanguage` |
| 41 | `hasLanguageSelection` |
| 49 | `setLanguage` |
| 63 | `applyLanguageDirection` |
| 84 | `getText` |
| 126 | `getTranslation` |

## utils/mirror-toggle.js

 | Line | Function |
|---:|---|
| 57 | `buildMirrorHtml` |
| 120 | `createTextLayers` |
| 159 | `createLineMirrorToggle` |
| 202 | `setLayerVisibility` |
| 224 | `createGlobalMirrorToggle` |

## utils/schema-validator.js

 | Line | Function |
|---:|---|
| 44 | `validateUnitData` |
| 149 | `validateSlides` |
| 221 | `finish` |
| 251 | `shouldValidate` |

## utils/storage.js

 | Line | Function |
|---:|---|
| 21 | `isLocalStorageAvailable` |
| 36 | `isSessionStorageAvailable` |
| 57 | `getLocal` |
| 74 | `setLocal` |
| 89 | `removeLocal` |
| 109 | `getSession` |
| 126 | `setSession` |
| 141 | `removeSession` |
| 159 | `loadCompletedLessons` |
| 169 | `saveCompletedLessons` |
| 177 | `loadCompletedUnits` |
| 187 | `saveCompletedUnits` |
| 195 | `loadUsageTracker` |
| 204 | `saveUsageTracker` |
| 213 | `loadScoreHistory` |
| 224 | `saveScoreHistory` |
| 236 | `addScoreToHistory` |
| 253 | `isPOSGameShown` |
| 263 | `setPOSGameShown` |
| 272 | `loadVocabCompletion` |
| 281 | `saveVocabCompletion` |
| 290 | `markVocabCompleted` |
| 301 | `isVocabCompleted` |
| 310 | `clearVocabCompletion` |
| 322 | `loadUnlockedFeatures` |
| 332 | `saveUnlockedFeatures` |
| 344 | `loadPracticeDays` |
| 354 | `savePracticeDays` |
| 366 | `loadGameState` |
| 375 | `saveGameState` |
| 383 | `clearAllGameData` |

## utils/timing.js

 | Line | Function |
|---:|---|
| 17 | `debounce` |
| 35 | `throttle` |
| 61 | `sleep` |
| 69 | `nextFrame` |
| 78 | `whenIdle` |
| 97 | `retry` |
| 123 | `withTimeout` |
| 138 | `createInterval` |

## Content coverage

| Unit | Lesson ID | Title | Cards |
|---|---|---|---:|
| U00 | U00_L01 | Greetings & Basics | 6 |
| U01 | U01_L01 | Identity & Introductions | 4 |
| U01 | U01_L02 | Interaction & Roles | 6 |
| U01 | U01_L03 | Family & Plurals | 6 |
| U01_PLUS | U01_PLUS_L01 | Possession with HAVE/HAS | 6 |
| U01_PLUS | U01_PLUS_L02 | Negative Possession | 6 |
| U01_PLUS | U01_PLUS_L03 | Questions with HAVE | 6 |
| U02 | U02_L01 | Morning Routine | 6 |
| U02 | U02_L02 | Actions Happening Now | 6 |
| U02 | U02_L03 | Habits & Frequency | 6 |
| U02 | U02_L04 | Questions & Negatives | 6 |
| U03 | U03_L01 | Preferences for Things | 6 |
| U03 | U03_L02 | Preferences for Activities | 6 |
| U03 | U03_L03 | Preferences with WH-Questions | 6 |
| U03 | U03_L04 | Personality Preferences | 6 |
| U04 | U04_L01 | Basic Past States | 6 |
| U04 | U04_L02 | Past Locations | 6 |
| U04 | U04_L03 | Past Time Expressions & Durations | 6 |
| U04 | U04_L04 | Past State Questions & Negation | 6 |
| U04 | U04_L05 | Complex Past Narratives | 6 |
| U05 | U05_L01 | Regular Past Actions | 6 |
| U05 | U05_L02 | Past Questions & Negatives | 6 |
| U06 | U06_L01 | Irregular Past Forms - Affirmative | 6 |
| U06 | U06_L02 | Irregular Past Negatives & Questions | 6 |
| U07 | U07_L01 | Irregular Past Forms - Common Verbs | 6 |
| U07 | U07_L02 | Complex Past Narratives | 6 |
| U08 | U08_L01 | Bedroom Furniture & Existence | 6 |
| U08 | U08_L02 | Activities in Rooms | 6 |
| U08 | U08_L03 | Indefinite Pronouns | 6 |
| U09 | U09_L01 | Basic Clothing & Possessive Determiners | 6 |
| U09 | U09_L02 | Materials & Possessive Pronouns | 6 |
| U09 | U09_L03 | Ownership Questions & Standalone Possession | 6 |
| U10 | U10_L01 | Shopping Preferences & Purpose | 6 |
| U10 | U10_L02 | Past Transactions & Quantifiers | 6 |
| U10 | U10_L03 | Prices & FOR Phrases | 6 |
| U11 | U11_L01 | Life Experiences | 6 |
| U12 | U12_L01 | Affirmative Plans | 6 |
