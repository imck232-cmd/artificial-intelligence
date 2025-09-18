// Fix: Removed circular dependency and moved data to constants.ts. Defined and exported Letter interface.
export interface Letter {
  id: number;
  char: string;
  name: string;
  forms: {
    isolated: string;
    initial: string;
    medial: string;
    final: string;
  };
  sounds: {
    fatha: string;
    damma: string;
    kasra: string;
  };
  words: {
    initial: { word: string; meaning: string };
    medial: { word: string; meaning: string };
    final: { word: string; meaning: string };
  };
}