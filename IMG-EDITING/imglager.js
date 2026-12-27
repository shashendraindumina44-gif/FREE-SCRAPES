/***
  @ Base: https://imglarger.com/
  @ Credit: Indumina
  @ Renamed by: Indumina
  @ Note: Anime image upscaler. Default type 13 with 2x scale.
***/

import axios from "axios";
import FormData from "form-data";
import fs from "node:fs";
import path from "node:path";

const induminaApiBase = "https://photoai.imglarger.com/api/PhoAi";

function induminaHeaders(extraHeaders = {}) {
  return {
    accept: "application/json, text/plain, */*",
    "accept-language": "en-US,en;q=0.9",
    origin: "https://imglarger.com",
    priority: "u=1, i",
    referer: "https://imglarger.com/",
    "sec-ch-ua":
      '"Chromium";v="142", "Google Chrome";v="142", "Not_A Brand";v="99"',
    "sec-ch-ua-mobile": "?1",
    "sec-ch-ua-platform": '"Android"',
    "sec-fetch-dest": "empty",
    "sec-fetch-mode": "cors",
    "sec-fetch-site": "same-site",
    "user-agent":
      "Mozilla/5.0 (Linux; Android 6.0; Nexus 5 Build/MRA58N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Mobile Safari/537.36",
    ...extraHeaders,
  };
}

function induminaOptions(options = {}) {
  const induminaType = options.type ?? 13;
  const induminaScale = options.scale ?? options.scaleRadio ?? 2;

  if (![0, 1, 2, 3, 13].includes(induminaType)) {
    throw new Error("Invalid type. Use 0, 1, 2, 3, or 13.");
  }

  if ([0, 13].includes(induminaType) && ![2, 4, 8].includes(induminaScale)) {
    throw new Error("Invalid scale. Use 2, 4, or 8.");
  }

  return { type: induminaType, scale: induminaScale };
}

function induminaErrorMessage(error, fallback) {
  return (
    error.response?.data?.message ||
    error.response?.data?.msg ||
    error.message ||
    fallback
  );
}

async function InduminaImgLargerUpload(input, options = {}) {
  const { type, scale } = induminaOptions(options);
  const induminaForm = new FormData();

  if (Buffer.isBuffer(input) || input instanceof Uint8Array) {
    induminaForm.append("file", Buffer.from(input), {
      filename: options.filename || "image.jpg",
      contentType: options.contentType || "image/jpeg",
    });
  } else if (typeof input === "string" && input.trim()) {
    if (!fs.existsSync(input)) {
      throw new Error(`File not found: ${input}`);
    }

    induminaForm.append("file", fs.createReadStream(input), {
      filename: path.basename(input),
    });
  } else {
    throw new Error("Image file path or Buffer is required.");
  }

  induminaForm.append("type", String(type));

  if ([0, 13].includes(type)) {
    induminaForm.append("scaleRadio", String(scale));
  }

  try {
    const induminaResponse = await axios.post(
      `${induminaApiBase}/Upload`,
      induminaForm,
      {
        headers: induminaHeaders(induminaForm.getHeaders()),
        timeout: options.timeout ?? 120000,
        maxBodyLength: Infinity,
        maxContentLength: Infinity,
      },
    );

    return induminaResponse.data?.data ?? induminaResponse.data;
  } catch (error) {
    throw new Error(
      `ImgLarger upload failed: ${induminaErrorMessage(error, "Unknown error")}`,
    );
  }
}

async function InduminaImgLargerCheckStatus(code, options = {}) {
  const induminaCode = String(code || "").trim();
  const { type } = induminaOptions(options);

  if (!induminaCode) {
    throw new Error("Code is required.");
  }

  try {
    const induminaResponse = await axios.post(
      `${induminaApiBase}/CheckStatus`,
      { code: induminaCode, type },
      {
        headers: induminaHeaders({ "content-type": "application/json" }),
        timeout: options.timeout ?? 30000,
      },
    );

    return induminaResponse.data?.data ?? induminaResponse.data;
  } catch (error) {
    throw new Error(
      `ImgLarger status check failed: ${induminaErrorMessage(error, "Unknown error")}`,
    );
  }
}

function induminaExtractCode(value) {
  if (typeof value === "string") return value;
  if (!value || typeof value !== "object") return null;

  return (
    value.code ||
    value.Code ||
    value.id ||
    value.taskId ||
    value.requestId ||
    induminaExtractCode(value.data) ||
    null
  );
}

function induminaExtractStatus(value) {
  if (!value || typeof value !== "object") return "";

  const induminaStatus =
    value.status ?? value.state ?? value.processStatus ?? value.process_status;

  if (typeof induminaStatus === "string") return induminaStatus.toLowerCase();
  return induminaExtractStatus(value.data);
}

function induminaExtractUrls(value, urls = []) {
  if (!value) return urls;

  if (typeof value === "string") {
    if (/^https?:\/\//i.test(value)) urls.push(value);
    return urls;
  }

  if (Array.isArray(value)) {
    value.forEach((item) => induminaExtractUrls(item, urls));
    return urls;
  }

  if (typeof value === "object") {
    const induminaPriorityKeys = [
      "downloadUrls",
      "download_urls",
      "downloadUrl",
      "download_url",
      "urls",
      "url",
      "result",
      "output",
      "image",
      "images",
    ];

    for (const key of induminaPriorityKeys) {
      if (key in value) induminaExtractUrls(value[key], urls);
    }

    if (urls.length === 0) {
      Object.values(value).forEach((item) => induminaExtractUrls(item, urls));
    }
  }

  return urls;
}

const induminaSleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function InduminaImgLarger(input, options = {}) {
  const { type, scale } = induminaOptions(options);
  const induminaUploadResult = await InduminaImgLargerUpload(input, options);
  const induminaCode = induminaExtractCode(induminaUploadResult);

  if (!induminaCode) {
    throw new Error("ImgLarger did not return a process code.");
  }

  const induminaInterval = options.interval ?? 3000;
  const induminaTimeout = options.processTimeout ?? 180000;
  const induminaStartedAt = Date.now();

  while (Date.now() - induminaStartedAt < induminaTimeout) {
    const induminaResult = await InduminaImgLargerCheckStatus(induminaCode, {
      ...options,
      type,
    });
    const induminaStatus = induminaExtractStatus(induminaResult);
    const induminaUrls = [...new Set(induminaExtractUrls(induminaResult))];

    if (["error", "failed", "fail"].includes(induminaStatus)) {
      throw new Error("ImgLarger processing failed.");
    }

    if (
      induminaUrls.length > 0 &&
      !["pending", "processing", "waiting", "running"].includes(induminaStatus)
    ) {
      return {
        status: true,
        code: induminaCode,
        type,
        scale,
        url: induminaUrls[0],
        urls: induminaUrls,
        raw: induminaResult,
      };
    }

    await induminaSleep(induminaInterval);
  }

  throw new Error("ImgLarger processing timed out.");
}

export {
  InduminaImgLarger,
  InduminaImgLargerUpload,
  InduminaImgLargerCheckStatus,
  InduminaImgLargerUpload as upload,
  InduminaImgLargerCheckStatus as get,
};
export default InduminaImgLarger;
