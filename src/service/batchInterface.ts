// import { mistralClient } from "../config/mistralClient";
// import fs from "fs";
// import path from "path";

// // Hardcoded local batch file path
// const LOCAL_BATCH_FILE = path.resolve("./batches/batch.jsonl");
// const DOWNLOADS_FOLDER = path.resolve("./downloads");

// function readBatchFile(chunkSize = 5) {
//   const lines = fs.readFileSync(LOCAL_BATCH_FILE, "utf-8").split("\n").filter(Boolean);
//   const chunks: string[][] = [];

//   for (let i = 0; i < lines.length; i += chunkSize) {
//     chunks.push(lines.slice(i, i + chunkSize));
//   }

//   return chunks;
// }
// export async function runBatchFromLocalFile() {
//   // Read local batch file
//   const batchFile = fs.readFileSync(LOCAL_BATCH_FILE);

//   // Upload batch file to Mistral
//   const batchData = await mistralClient.files.upload({
//     file: {
//       fileName: path.basename(LOCAL_BATCH_FILE),
//       content: batchFile,
//     },
//     purpose: "batch",
//   });

//   // Create batch job
//   const job = await mistralClient.batch.jobs.create({
//     inputFiles: [batchData.id],
//     model: "mistral-small-latest",
//     endpoint: "/v1/chat/completions",
//   });

//   return job;
// }

// export async function getBatchJob(jobId: string) {
//   return mistralClient.batch.jobs.get({ jobId });
// }

// export async function downloadBatchResults(jobId: string) {
//   const job = await getBatchJob(jobId);

//   if (!job.outputFile) throw new Error("Batch output file not ready yet");

//   const outputFileStream = await mistralClient.files.download({ fileId: job.outputFile });

//   if (!fs.existsSync(DOWNLOADS_FOLDER)) fs.mkdirSync(DOWNLOADS_FOLDER);

//   const outputPath = path.join(DOWNLOADS_FOLDER, `${jobId}.jsonl`);
//   const writeStream = fs.createWriteStream(outputPath);

//   await outputFileStream.pipeTo(
//     new WritableStream({
//       write(chunk) {
//         writeStream.write(chunk);
//       },
//       close() {
//         writeStream.end();
//       },
//     })
//   );

//   return outputPath;
// }




import { mistralClient } from "../config/mistralClient";
import fs from "fs";
import path from "path";

const LOCAL_BATCH_FILE = path.resolve("./batches/batch_input_file.jsonl");
const DOWNLOADS_FOLDER = path.resolve("./downloads");

function readBatchChunks(chunkSize = 1): string[][] {
  const lines = fs.readFileSync(LOCAL_BATCH_FILE, "utf-8").split("\n").filter(Boolean);
  const chunks: string[][] = [];

  for (let i = 0; i < lines.length; i += chunkSize) {
    chunks.push(lines.slice(i, i + chunkSize));
  }

  return chunks;
}

export async function runBatchFromLocalFile() {
  const chunks = readBatchChunks(1); // Adjust chunk size as needed
  const jobs: any[] = [];

  for (let index = 0; index < chunks.length; index++) {
    const chunk = chunks[index];
    const tempFilePath = path.resolve(`./batches/temp_batch_${index}.jsonl`);

    fs.writeFileSync(tempFilePath, chunk.join("\n"), "utf-8");
    console.log(`Uploading chunk ${index + 1}/${chunks.length}...`);

    // Upload the chunk file
    const batchData = await mistralClient.files.upload({
      file: {
        fileName: path.basename(tempFilePath),
        content: fs.readFileSync(tempFilePath),
      },
      purpose: "batch",
    });
 
    // Create a batch job
    const job = await mistralClient.batch.jobs.create({
      inputFiles: [batchData.id],
      model: "mistral-small-latest",
      endpoint: "/v1/chat/completions",
      metadata: { chunk: `${index}` },
    });

    jobs.push(job);
    console.log(`✅ Created batch job ${job.id} (chunk ${index + 1})`);

    // Optional: Delete temporary file after upload
    fs.unlinkSync(tempFilePath);
  }

  return jobs;
}

export async function getBatchJob(jobId: string) {
  return mistralClient.batch.jobs.get({ jobId });
}

export async function downloadBatchResults(jobId: string) {
  const job = await getBatchJob(jobId);

  if (!job.outputFile) {
    throw new Error("Batch output file not ready yet. Try again later.");
  }

  const outputFileStream = await mistralClient.files.download({ fileId: job.outputFile });

  if (!fs.existsSync(DOWNLOADS_FOLDER)) fs.mkdirSync(DOWNLOADS_FOLDER);

  const outputPath = path.join(DOWNLOADS_FOLDER, `${jobId}.jsonl`);
  const writeStream = fs.createWriteStream(outputPath);

  await outputFileStream.pipeTo(
    new WritableStream({
      write(chunk) {
        writeStream.write(chunk);
      },
      close() {
        writeStream.end();
      },
    })
  );

  console.log(`✅ Batch result downloaded: ${outputPath}`);
  return outputPath;
}
