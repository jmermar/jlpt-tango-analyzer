import tangoJlpt from "./tango-jlpt.json";

export const dataBaseClearWords = () => {
  localStorage.setItem("words", JSON.stringify([]));
};

export const databaseAddWords = (newWords: string[]): string[] => {
  const prevWords: string[] = databaseGetWords();

  const allWords = [...new Set([...prevWords, ...newWords])];
  localStorage.setItem("words", JSON.stringify(allWords));
  return allWords;
};

export const databaseGetWords = (): string[] => {
  return JSON.parse(localStorage.getItem("words") ?? "[]") ?? [];
};

export type JLPTResults = {
  N5: { known: number; total: number };
  N4: { known: number; total: number };
  N3: { known: number; total: number };
  N2: { known: number; total: number };
  N1: { known: number; total: number };
};

export const databaseEmptyJLPTResults = (): JLPTResults => {
  const known = databaseGetWords();
  const getCount = (level: string) => ({
    known: 0,
    total: Object.keys(tangoJlpt).filter(
      (key) => (tangoJlpt as any)[key] === level,
    ).length,
  });

  return {
    N5: getCount("N5"),
    N4: getCount("N4"),
    N3: getCount("N3"),
    N2: getCount("N2"),
    N1: getCount("N1"),
  };
};

export const databaseGetJLPTResults = (): JLPTResults => {
  const known = databaseGetWords();
  const analyzeForLevel = (level: string): { known: number; total: number } => {
    const allWords = new Set(
      Object.keys(tangoJlpt).filter((key) => (tangoJlpt as any)[key] === level),
    );
    return {
      known: known.filter((word) => allWords.has(word)).length,
      total: allWords.size,
    };
  };

  return {
    N5: analyzeForLevel("N5"),
    N4: analyzeForLevel("N4"),
    N3: analyzeForLevel("N3"),
    N2: analyzeForLevel("N2"),
    N1: analyzeForLevel("N1"),
  };
};
