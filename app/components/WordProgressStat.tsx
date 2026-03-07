import { useEffect, useState } from "react";

interface WordProgressStatProps {
  progress: { total: number; known: number };
  level: string;
}

export const WordProgressStat = ({
  progress,
  level,
}: WordProgressStatProps) => {
  const percentage = (100 * progress.known) / progress.total;
  const [barProgress, setBarProgress] = useState(0);

  useEffect(() => {
    setBarProgress(0);
    const timeoutId = setTimeout(() => {
      setBarProgress(percentage);
    }, 50);

    return () => clearTimeout(timeoutId);
  }, [percentage]);
  return (
    <div className="flex flex-col gap-1">
      <p className="text-fg font-mono text-lg">
        <strong>{level}:</strong>
      </p>
      <div className="w-full bg-bar-bg rounded-full overflow-hidden h-5">
        <div
          className="bg-bar-fg rounded-full transition-all duration-1000 ease-out h-5"
          style={{ width: `${barProgress}%` }}
        />
      </div>
      <p className=" text-fg font-mono text-lg">
        {" "}
        <strong>{progress.known}</strong> of {progress.total} words known.
      </p>
    </div>
  );
};
