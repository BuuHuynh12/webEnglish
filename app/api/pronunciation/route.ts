import { NextResponse } from "next/server";

const GEMINI_MODEL = "gemini-3.7-flash";
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

interface PronunciationRequestBody {
  audioBase64: string;
  mimeType: string;
  targetText: string;
}

interface GeminiResult {
  transcript: string;
  score: number;
  feedback: string;
}

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Server chưa cấu hình GEMINI_API_KEY." },
      { status: 500 }
    );
  }

  let body: PronunciationRequestBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Dữ liệu gửi lên không hợp lệ." }, { status: 400 });
  }

  const { audioBase64, mimeType, targetText } = body;
  if (!audioBase64 || !mimeType || !targetText) {
    return NextResponse.json({ error: "Thiếu dữ liệu âm thanh hoặc câu mẫu." }, { status: 400 });
  }

  const prompt = `Bạn là giáo viên phát âm tiếng Anh, chấm điểm NGHIÊM KHẮC và trung thực dựa trên âm thanh thực tế nghe được — không suy đoán, không tự bịa ra nội dung không có trong audio. Người học được yêu cầu đọc to câu/từ sau: "${targetText}".

Hãy nghe kỹ file âm thanh đính kèm rồi trả lời:
1. transcript: phiên âm chính xác những gì bạn THỰC SỰ nghe được. Nếu audio im lặng, không có giọng nói, chỉ có tiếng ồn, hoặc không nghe rõ nội dung, transcript PHẢI để chuỗi rỗng "".
2. score: điểm phát âm từ 0 đến 100. QUY TẮC BẮT BUỘC: nếu không phát hiện được giọng nói con người rõ ràng trong audio (im lặng, tiếng ồn, quá nhỏ, không phải tiếng nói), score PHẢI bằng 0, bất kể câu mẫu là gì. Chỉ chấm điểm dựa trên giọng nói thực sự nghe được, so với câu mẫu.
3. feedback: nhận xét ngắn gọn bằng tiếng Việt (2-3 câu). Nếu không nghe thấy giọng nói, feedback phải nói rõ "Không phát hiện được giọng nói trong bản ghi âm, vui lòng thử ghi âm lại." Nếu có giọng nói, chỉ ra lỗi phát âm cụ thể và cách cải thiện, hoặc khen ngợi nếu tốt.

Trả lời đúng theo schema JSON được cung cấp, không thêm text nào khác.`;

  const requestBody = JSON.stringify({
    contents: [
      {
        parts: [{ text: prompt }, { inlineData: { mimeType, data: audioBase64 } }],
      },
    ],
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: {
        type: "OBJECT",
        properties: {
          transcript: { type: "STRING" },
          score: { type: "INTEGER" },
          feedback: { type: "STRING" },
        },
        required: ["transcript", "score", "feedback"],
      },
    },
  });

  const MAX_ATTEMPTS = 3;
  const RETRYABLE_STATUS = new Set([429, 503]);

  try {
    let geminiResponse: Response | null = null;
    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
      geminiResponse = await fetch(GEMINI_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: requestBody,
      });

      if (geminiResponse.ok) break;

      const errText = await geminiResponse.text();
      console.error(`Gemini API error (attempt ${attempt}/${MAX_ATTEMPTS}):`, geminiResponse.status, errText);

      const shouldRetry = RETRYABLE_STATUS.has(geminiResponse.status) && attempt < MAX_ATTEMPTS;
      if (!shouldRetry) {
        return NextResponse.json(
          { error: "Không gọi được dịch vụ chấm phát âm. Thử lại sau." },
          { status: 502 }
        );
      }
      await new Promise((resolve) => setTimeout(resolve, attempt * 1500));
    }

    const data = await geminiResponse!.json();
    const text: string | undefined = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) {
      return NextResponse.json({ error: "Không nhận được kết quả từ AI." }, { status: 502 });
    }

    const result: GeminiResult = JSON.parse(text);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Pronunciation route error:", error);
    return NextResponse.json({ error: "Có lỗi xảy ra khi chấm phát âm." }, { status: 500 });
  }
}
