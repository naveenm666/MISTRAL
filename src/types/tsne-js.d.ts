declare module "tsne-js" {
  export class TSNE {
    constructor(config?: {
      dim?: number;
      perplexity?: number;
      earlyExaggeration?: number;
      learningRate?: number;
      nIter?: number;
      metric?: string;
    });

    init(options: { data: number[][]; type?: string }): void;

    step(): void;

    getOutput(): number[][];

    getOutputScaled(): number[][];
  }
}
