import React from "react";
import { databaseGetJLPTResults, JLPTResults } from "../logic/Database";
import { WordProgressStat } from "./WordProgressStat";

interface WordStatsProps {
  words: string[];
  results: JLPTResults;
}

export const WordStats = (props: WordStatsProps) => {
  const knownWords = props.words.length;
  const results = props.results;

  return (
    <div className="flex flex-col w-full gap-3">
      <h1 className="text-3xl font-mono font-bold text-title"> Progress </h1>
      <div className="text-fg font-mono">
        <strong>{knownWords}</strong> words known.
      </div>
      <div className="flex flex-col gap-3">
        <h1 className="text-2xl font-mono font-bold text-title"> JLPT stats</h1>
        <WordProgressStat progress={results.N5} level="N5" />
        <WordProgressStat progress={results.N4} level="N4" />
        <WordProgressStat progress={results.N3} level="N3" />
        <WordProgressStat progress={results.N2} level="N2" />
        <WordProgressStat progress={results.N1} level="N1" />
      </div>
    </div>
  );
};
