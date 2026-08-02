"use client";

import React from "react";
import type { AppUser } from "@/types";
import { useWorkspace } from "../hooks/use-workspace";
import { TopNav } from "./top-nav";
import { LeftSidebar } from "./left-sidebar";
import { EditorContainer } from "./editor-container";
import { RightPanel } from "./right-panel";
import { BottomConsole } from "./bottom-console";
import { StatusBar } from "./status-bar";
import { SaveModal } from "./save-modal";
import { TestCaseModal } from "./test-case-modal";

interface WorkspaceShellProps {
  user: AppUser;
}

export function WorkspaceShell({ user }: WorkspaceShellProps) {
  const {
    code,
    setCode,
    title,
    setTitle,
    currentProgramId,
    isDirty,
    isSaving,
    lastSavedTime,
    savedPrograms,
    activeTab,
    setActiveTab,
    isSidebarOpen,
    setIsSidebarOpen,
    isRightPanelOpen,
    setIsRightPanelOpen,
    isConsoleOpen,
    setIsConsoleOpen,
    isTestCaseModalOpen,
    setIsTestCaseModalOpen,
    testCase1,
    testCase2,
    editorPosition,
    setEditorPosition,
    editorSettings,
    setEditorSettings,
    consoleOutputs,
    executionState,
    isSaveModalOpen,
    setIsSaveModalOpen,
    handleRun,
    handleExecuteWithTestCases,
    handleSave,
    handleVisualize,
    handleNewProgram,
    handleLoadProgram,
    handleLoadExample,
    handleDeleteProgram,
    handleToggleFavorite,
    handleModalSaveAndContinue,
    handleModalDiscardAndContinue,
    handleClearConsole,
  } = useWorkspace(user.id, user.fullName || "Learner");

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-background text-foreground select-none">
      {/* Top Header Navigation */}
      <TopNav
        title={title}
        onTitleChange={setTitle}
        onSave={handleSave}
        onRun={handleRun}
        onVisualize={handleVisualize}
        isSaving={isSaving}
        isExecuting={executionState.isExecuting}
        isDirty={isDirty}
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        onToggleRightPanel={() => setIsRightPanelOpen(!isRightPanelOpen)}
        onToggleConsole={() => setIsConsoleOpen(!isConsoleOpen)}
        isRightPanelOpen={isRightPanelOpen}
        isConsoleOpen={isConsoleOpen}
        userName={user.fullName || "Learner"}
        userEmail={user.email || ""}
      />

      {/* Main Workspace Body */}
      <div className="relative flex flex-1 overflow-hidden">
        {/* Left Explorer Sidebar */}
        <LeftSidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          onNewProgram={handleNewProgram}
          savedPrograms={savedPrograms}
          currentProgramId={currentProgramId}
          onLoadProgram={handleLoadProgram}
          onLoadExample={handleLoadExample}
          onDeleteProgram={handleDeleteProgram}
          onToggleFavorite={handleToggleFavorite}
          editorSettings={editorSettings}
          onUpdateSettings={(newSettings) =>
            setEditorSettings((prev) => ({ ...prev, ...newSettings }))
          }
        />

        {/* Center & Bottom Area: Editor + Bottom Terminal */}
        <main className="flex flex-1 flex-col overflow-hidden bg-[#0D1117]">
          {/* Monaco Editor Container */}
          <div className="flex-1 overflow-hidden">
            <EditorContainer
              code={code}
              onChange={setCode}
              onPositionChange={setEditorPosition}
              onSaveShortcut={handleSave}
              onRunShortcut={handleRun}
              onVisualizeShortcut={handleVisualize}
              settings={editorSettings}
            />
          </div>

          {/* Bottom Console Terminal */}
          <BottomConsole
            isOpen={isConsoleOpen}
            onToggle={() => setIsConsoleOpen(!isConsoleOpen)}
            outputs={consoleOutputs}
            onClear={handleClearConsole}
            executionState={executionState}
          />
        </main>

        {/* Right Info Panel */}
        <RightPanel
          isOpen={isRightPanelOpen}
          onClose={() => setIsRightPanelOpen(false)}
          code={code}
          lastSaved={lastSavedTime}
          executionState={executionState}
        />
      </div>

      {/* Footer Status Bar */}
      <StatusBar
        position={editorPosition}
        isDirty={isDirty}
        isSaving={isSaving}
      />

      {/* Test Case Input Modal */}
      <TestCaseModal
        isOpen={isTestCaseModalOpen}
        onClose={() => setIsTestCaseModalOpen(false)}
        onRun={handleExecuteWithTestCases}
        defaultTestCase1={testCase1}
        defaultTestCase2={testCase2}
        programTitle={title}
      />

      {/* Save Modal for Unsaved Changes */}
      <SaveModal
        isOpen={isSaveModalOpen}
        onClose={() => setIsSaveModalOpen(false)}
        onSaveAndContinue={handleModalSaveAndContinue}
        onDiscardAndContinue={handleModalDiscardAndContinue}
        title={title}
      />
    </div>
  );
}
