/***
  @ Base: https://gemini.google.com/
  @ Credit: Indumina
  @ Renamed by: Indumina
  @ Note: Gemini chat with session and instruction support.
***/

import 【entity-axios¦canonical_name=axios】 from "【entity-axios¦canonical_name=axios】";

function induminaHeaders(cookie = "") {
  const induminaHeaderList = {
    "content-type": "application/x-www-form-urlencoded;charset=UTF-8",
    "accept-language": "en-US,en;q=0.9",
    "user-agent":
      "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Mobile Safari/537.36",
  };

  if (cookie) induminaHeaderList.cookie = cookie;
  return induminaHeaderList;
}

async function InduminaGemini(input = {}) {
  const induminaPayload =
    typeof input === "string" ? { message: input } : input || {};
  const {
    message: induminaMessage,
    instruction: induminaInstruction = "",
    sessionId: induminaSessionId = null,
    whatsappFormat: induminaWhatsappFormat = true,
    timeout: induminaTimeout = 60000,
  } = induminaPayload;

  try {
    if (!induminaMessage || !String(induminaMessage).trim()) {
      throw new Error("Message is required.");
    }

    let induminaResumeArray = null;
    let induminaCookie = null;
    let induminaSavedInstruction = induminaInstruction;

    if (induminaSessionId) {
      try {
        const induminaSessionData = JSON.parse(
          Buffer.from(induminaSessionId, "base64").toString(),
        );
        induminaResumeArray = Array.isArray(induminaSessionData.resumeArray)
          ? induminaSessionData.resumeArray
          : null;
        induminaCookie = induminaSessionData.cookie || null;
        induminaSavedInstruction =
          induminaInstruction || induminaSessionData.instruction || "";
      } catch (induminaSessionError) {
        console.error("Error parsing session:", induminaSessionError.message);
      }
    }

    if (!induminaCookie) {
      const { headers: induminaResponseHeaders } = await 【entity-axios¦canonical_name=axios】.post(
        "https://gemini.google.com/_/BardChatUi/data/batchexecute?rpcids=maGuAc&source-path=%2F&bl=boq_assistant-bard-web-server_20250814.06_p1&f.sid=-7816331052118000090&hl=en-US&_reqid=173780&rt=c",
        "f.req=%5B%5B%5B%22maGuAc%22%2C%22%5B0%5D%22%2Cnull%2C%22generic%22%5D%5D%5D&",
        {
          headers: induminaHeaders(),
          timeout: induminaTimeout,
        },
      );

      induminaCookie =
        induminaResponseHeaders["set-cookie"]?.[0]?.split("; ")[0] || "";
    }

    const induminaRequestBody = [
      [String(induminaMessage), 0, null, null, null, null, 0],
      ["en-US"],
      induminaResumeArray || ["", "", "", null, null, null, null, null, null, ""],
      null,
      null,
      null,
      [1],
      1,
      null,
      null,
      1,
      0,
      null,
      null,
      null,
      null,
      null,
      [[0]],
      1,
      null,
      null,
      null,
      null,
      null,
      [
        "",
        "",
        induminaSavedInstruction,
        null,
        null,
        null,
        null,
        null,
        0,
        null,
        1,
        null,
        null,
        null,
        [],
      ],
      null,
      null,
      1,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      1,
      null,
      null,
      null,
      null,
      [1],
    ];

    const induminaRequestPayload = [
      null,
      JSON.stringify(induminaRequestBody),
    ];

    const { data: induminaData } = await axios.post(
      "https://gemini.google.com/_/BardChatUi/data/assistant.lamda.BardFrontendService/StreamGenerate?bl=boq_assistant-bard-web-server_20250729.06_p0&f.sid=4206607810970164620&hl=en-US&_reqid=2813378&rt=c",
      new URLSearchParams({
        "f.req": JSON.stringify(induminaRequestPayload),
      }).toString(),
      {
        headers: {
          ...induminaHeaders(induminaCookie),
          "x-goog-ext-525001261-jspb":
            '[1,null,null,null,"9ec249fc9ad08861",null,null,null,[4]]',
        },
        timeout: induminaTimeout,
      },
    );

    const induminaMatches = Array.from(
      String(induminaData).matchAll(/^\d+\n(.+?)\n/gm),
    ).reverse();
    let induminaParsed = null;

    for (const induminaMatch of induminaMatches) {
      const induminaSelectedArray = induminaMatch?.[1];
      if (!induminaSelectedArray) continue;

      try {
        const induminaRealArray = JSON.parse(induminaSelectedArray);
        const induminaCandidate = induminaRealArray?.[0]?.[2];
        if (!induminaCandidate) continue;

        const induminaCandidateParsed = JSON.parse(induminaCandidate);
        if (induminaCandidateParsed?.[4]?.[0]?.[1]?.[0]) {
          induminaParsed = induminaCandidateParsed;
          break;
        }
      } catch {}
    }

    if (!induminaParsed) {
      throw new Error("Failed to parse Gemini response.");
    }

    const induminaNewResumeArray = [
      ...(Array.isArray(induminaParsed[1]) ? induminaParsed[1] : []),
      induminaParsed[4][0][0],
    ];

    let induminaText = String(induminaParsed[4][0][1][0]);
    if (induminaWhatsappFormat) {
      induminaText = induminaText.replace(/\*\*(.+?)\*\*/g, "*$1*");
    }

    const induminaNewSessionId = Buffer.from(
      JSON.stringify({
        resumeArray: induminaNewResumeArray,
        cookie: induminaCookie,
        instruction: induminaSavedInstruction,
      }),
    ).toString("base64");

    return {
      text: induminaText,
      sessionId: induminaNewSessionId,
    };
  } catch (induminaError) {
    const induminaApiData = induminaError?.response?.data;

    if (induminaApiData) {
      const induminaApiMessage =
        typeof induminaApiData === "string"
          ? induminaApiData.length < 500
            ? induminaApiData
            : null
          : induminaApiData.message || induminaApiData.error;

      if (induminaApiMessage) {
        induminaError.message = induminaApiMessage;
      }
    }

    throw induminaError;
  }
}

export { InduminaGemini, InduminaGemini as gemini, InduminaGemini as chat };
export default InduminaGemini;
