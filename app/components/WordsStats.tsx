import React from "react";
import { databaseGetJLPTResults, JLPTResults } from "../logic/Database";

interface WordStatsProps {
  words: string[];
  results: JLPTResults;
}

interface JLPTLevelProgressProps {
  progress: { total: number; known: number };
  level: string;
}

const JLPTLevelProgress = ({ progress, level }: JLPTLevelProgressProps) => {
  return (
    <p className="text-fg font-mono text-lg">
      <strong>{level}:</strong> {progress.known} of {progress.total} words
      known.
    </p>
  );
};

export const WordStats = (props: WordStatsProps) => {
  const knownWords = props.words.length;
  const results = props.results;

  return (
    <div className="flex flex-col w-full gap-3">
      <h1 className="text-3xl font-mono font-bold text-title"> Progress </h1>
      <div className="text-fg font-mono"> {knownWords} words known.</div>
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-mono font-bold text-title"> JLPT stats</h1>
        <JLPTLevelProgress progress={results.N5} level="N5" />
        <JLPTLevelProgress progress={results.N4} level="N4" />
        <JLPTLevelProgress progress={results.N3} level="N3" />
        <JLPTLevelProgress progress={results.N2} level="N2" />
        <JLPTLevelProgress progress={results.N1} level="N1" />
      </div>
    </div>
  );
};
