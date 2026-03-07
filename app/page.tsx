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
import { LoadingResults } from "./components/LoadingResults";
import { ReactIcon } from "./icons/ReactIcon";

export default function Home() {
  const [getWordsKnown, setWordsKnown] = useState<string[]>([]);
  const [jlptResults, setJlptResults] = useState<JLPTResults>(
    databaseEmptyJLPTResults(),
  );
  const [thinking, setThinking] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setWordsKnown(databaseGetWords());
    setJlptResults(databaseGetJLPTResults());
    setLoaded(true);
  }, [setWordsKnown]);
  return (
    <div className="flex  flex-col min-h-screen items-center justify-center bg-background font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center gap-4 py-12">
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
            setThinking(true);
            const newWords = await extractMorphs(text);
            setWordsKnown(databaseAddWords(newWords));
            setJlptResults(databaseGetJLPTResults());
            setThinking(false);
          }}
          onClear={() => {
            dataBaseClearWords();
            setWordsKnown([]);
            setJlptResults(databaseGetJLPTResults());
          }}
        />
        {thinking ? (
          <LoadingResults text="Importing words" />
        ) : loaded ? (
          <WordStats words={getWordsKnown} results={jlptResults} />
        ) : (
          <LoadingResults text="Loading" />
        )}
      </main>
      <div className="flex flex-row gap-2 w-full max-w-3xl">
        <p className="text-fg font-mono text-md">
          Made by José Meroño with <strong>React</strong> and
          <strong> NextJS</strong>
        </p>
        <a
          className="font-bold my-auto"
          href="https://github.com/jmermar/jlpt-tango-analyzer"
        >
          <ReactIcon />
        </a>
      </div>
    </div>
  );
}
