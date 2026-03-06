import { builder, IpadicFeatures, Tokenizer } from "kuromoji";
export const extractMorphs = async function (text: string): Promise<string[]> {
  const tokenizer = await new Promise<Tokenizer<IpadicFeatures>>(
    (resolve, error) =>
      builder({}).build((err, tokenizer) =>
        err ? error(err) : resolve(tokenizer),
      ),
  );

  const result = tokenizer.tokenize(text);

  const morphs = new Set<string>();
  result.forEach((feature) => {
    if (feature.word_type === "KNOWN") {
      morphs.add(feature.basic_form);
    }
  });

  return Array.from(morphs);
};
