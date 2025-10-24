import { mistralClient } from "../../config/mistralClient";
import { supabase } from "../../config/supabaseClient";
const euclideanDistance = require("ml-distance-euclidean").default;
import { TSNE } from "tsne-js";


export const embeddingService = {
  async generateEmbedding(text: string): Promise<number[]> {
    const response = await mistralClient.embeddings.create({
      model: "mistral-embed",
      inputs: [text],
    });
    const embedding = response.data?.[0]?.embedding;
    if (!embedding) throw new Error("Failed to get embedding from response.");
    return embedding;
  },

  async saveTextWithEmbedding(text: string) {
    const embedding = await this.generateEmbedding(text);
    const { data, error } = await supabase
      .from("embeddings")
      .insert([{ text, vector: embedding }])
      .select();
    if (error) throw new Error(error.message);
    return data;
  },
//   async retryWithBackoff(fn: Function, retries = 5, delay = 1000) {
//   for (let i = 0; i < retries; i++) {
//     try {
//       return await fn();
//     } catch (err: any) {
//       if (err.code === 3505) {
//         await new Promise(res => setTimeout(res, delay));
//         delay *= 2; // exponential backoff
//       } else {
//         throw err;
//       }
//     }
//   }
//   throw new Error("Max retries reached for Mistral API.");
// },

//   async calculateTextDistance(text1: string, text2: string) {
 
//     const emb1 = await this.retryWithBackoff(() => this.generateEmbedding(text1));
//     const emb2 = await this.retryWithBackoff(() => this.generateEmbedding(text2));

//     const distance = euclideanDistance(emb1, emb2);
//     return { text1, text2, distance };
//   },

  // async detectParaphrase(sentences: string[]) {
  //   const embeddings = await Promise.all(sentences.map(t => this.generateEmbedding(t)));
  //   const distances = [];
  //   for (let i = 0; i < embeddings.length; i++) {
  //     for (let j = i + 1; j < embeddings.length; j++) {
  //       const distance = euclideanDistance(embeddings[i], embeddings[j]);
  //       distances.push({ pair: [sentences[i], sentences[j]], distance });
  //     }
  //   }
  //   return distances;
  // },

  async getEmbeddingsByChunks(texts: string[], chunkSize = 50): Promise<number[][]> {
  const chunks = [];
  for (let i = 0; i < texts.length; i += chunkSize) {
    chunks.push(texts.slice(i, i + chunkSize));
  }

  const allEmbeddings: number[][] = [];
  for (const chunk of chunks) {
    const response = await mistralClient.embeddings.create({
      model: "mistral-embed",
      inputs: chunk,
    });

    allEmbeddings.push(...response.data.map((item: any) => item.embedding));
  }

  return allEmbeddings;
},

async visualizeEmbeddings(embeddings: number[][]) {
  const tsne = new TSNE({ dim: 2, perplexity: 30 });
  tsne.init({ data: embeddings, type: "dense" });

  for (let i = 0; i < 500; i++) tsne.step();
  return tsne.getOutputScaled();
}
};
