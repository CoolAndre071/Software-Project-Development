/* MARKER-MAKE-KIT-INVOKED */
import { useState, useCallback } from "react";
import { LandingPage } from "./components/LandingPage";
import { Questionnaire, type QuestionnaireAnswers } from "./components/Questionnaire";
import { LoadingScreen } from "./components/LoadingScreen";
import { ResultsPage } from "./components/ResultsPage";

type Screen = "landing" | "questionnaire" | "loading" | "results";

export default function App() {
  const [screen, setScreen] = useState<Screen>("landing");
  const [answers, setAnswers] = useState<QuestionnaireAnswers | null>(null);

  const handleQuestionnaireComplete = useCallback((a: QuestionnaireAnswers) => {
    setAnswers(a);
    setScreen("loading");
  }, []);

  const handleLoadingDone = useCallback(() => {
    setScreen("results");
  }, []);

  const handleRestart = useCallback(() => {
    setAnswers(null);
    setScreen("landing");
  }, []);

  return (
    <div className="size-full">
      {screen === "landing" && (
        <LandingPage onStart={() => setScreen("questionnaire")} />
      )}
      {screen === "questionnaire" && (
        <Questionnaire
          onComplete={handleQuestionnaireComplete}
          onBack={() => setScreen("landing")}
        />
      )}
      {screen === "loading" && (
        <LoadingScreen onDone={handleLoadingDone} />
      )}
      {screen === "results" && answers && (
        <ResultsPage answers={answers} onRestart={handleRestart} />
      )}
    </div>
  );
}
