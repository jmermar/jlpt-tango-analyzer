"use client";
import { useEffect, useState } from "react";
import { TextEvaluator } from "./components/TextEvaluator";
import { WordStats } from "./components/WordsStats";
import {
  databaseAddWords,
  dataBaseClearWords,
  databaseEmptyJLPTResults,
  databaseGetJLPTResults,
  databaseGetWords,
  JLPTResults,
} from "./logic/Database";
import { extractMorphs } from "./logic/MorphAnalyzer";

export default function Home() {
  const [getWordsKnown, setWordsKnown] = useState<string[]>([]);
  const [jlptResults, setJlptResults] = useState<JLPTResults>(
    databaseEmptyJLPTResults(),
  );

  useEffect(() => {
    setWordsKnown(databaseGetWords());
    setJlptResults(databaseGetJLPTResults());
  }, [setWordsKnown]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-background font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center gap-4 py-12 px-16">
        <header className="">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-mono font-bold text-title mb-2 tracking-tight">
              Tango Level Evaluator
            </h1>
            <p className="text-lg md:text-xl font-mono text-title font-bold max-w-2xl mx-auto">
              Check how advanced your japanese is
            </p>
          </div>
        </header>

        <TextEvaluator
          onEvaluated={async (text) => {
            const newWords = await extractMorphs(text);
            setWordsKnown(databaseAddWords(newWords));
            setJlptResults(databaseGetJLPTResults());
          }}
          onClear={() => {
            dataBaseClearWords();
            setWordsKnown([]);
            setJlptResults(databaseGetJLPTResults());
          }}
        />
        <WordStats words={getWordsKnown} results={jlptResults} />
      </main>
    </div>
  );
}
