"use client";

import { useRef, useState } from "react";
import type { SpeakingExercise as SpeakExercise } from "@/data/exercises";

interface Result {
  transcript: string;
  score: number;
  feedback: string;
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = reader.result as string;
      resolve(dataUrl.split(",")[1] ?? "");
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function pickMimeType(): string {
  const candidates = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg;codecs=opus"];
  for (const type of candidates) {
    if (typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported(type)) return type;
  }
  return "";
}

export default function SpeakingExercise({ exercise }: { exercise: SpeakExercise }) {
  const [recording, setRecording] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const startedAtRef = useRef<number>(0);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const volumeIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const maxVolumeRef = useRef<number>(0);

  const MIN_RECORDING_MS = 600;
  const SILENCE_THRESHOLD = 6; // deviation from 128 baseline in time-domain byte samples

  function startVolumeMonitor(stream: MediaStream) {
    const AudioContextCtor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const audioContext = new AudioContextCtor();
    const source = audioContext.createMediaStreamSource(stream);
    const analyser = audioContext.createAnalyser();
    analyser.fftSize = 512;
    source.connect(analyser);
    audioContextRef.current = audioContext;
    analyserRef.current = analyser;
    maxVolumeRef.current = 0;

    const buffer = new Uint8Array(analyser.frequencyBinCount);
    volumeIntervalRef.current = setInterval(() => {
      analyser.getByteTimeDomainData(buffer);
      let sumSquares = 0;
      for (let i = 0; i < buffer.length; i++) {
        const deviation = buffer[i] - 128;
        sumSquares += deviation * deviation;
      }
      const rms = Math.sqrt(sumSquares / buffer.length);
      if (rms > maxVolumeRef.current) maxVolumeRef.current = rms;
    }, 100);
  }

  function stopVolumeMonitor() {
    if (volumeIntervalRef.current) clearInterval(volumeIntervalRef.current);
    volumeIntervalRef.current = null;
    audioContextRef.current?.close().catch(() => {});
    audioContextRef.current = null;
    analyserRef.current = null;
  }

  async function startRecording() {
    setError(null);
    setResult(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = pickMimeType();
      const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
      chunksRef.current = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach((track) => track.stop());
        stopVolumeMonitor();

        const durationMs = Date.now() - startedAtRef.current;
        if (durationMs < MIN_RECORDING_MS) {
          setError("Ghi âm quá ngắn, chưa kịp thu được giọng nói. Bấm ghi âm và đọc to lại nhé.");
          return;
        }
        if (maxVolumeRef.current < SILENCE_THRESHOLD) {
          setError("Không phát hiện được giọng nói trong bản ghi âm. Kiểm tra microphone và nói to hơn, rồi thử lại.");
          return;
        }
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" });
        await submitRecording(blob, recorder.mimeType || "audio/webm");
      };

      recorder.start();
      mediaRecorderRef.current = recorder;
      startedAtRef.current = Date.now();
      startVolumeMonitor(stream);
      setRecording(true);
    } catch {
      setError("Không truy cập được microphone. Kiểm tra quyền truy cập mic của trình duyệt.");
    }
  }

  function stopRecording() {
    mediaRecorderRef.current?.stop();
    setRecording(false);
  }

  function playSample() {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(exercise.targetText);
    utterance.lang = "en-US";
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  }

  async function submitRecording(blob: Blob, mimeType: string) {
    setLoading(true);
    setError(null);
    try {
      const audioBase64 = await blobToBase64(blob);
      const res = await fetch("/api/pronunciation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ audioBase64, mimeType, targetText: exercise.targetText }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Có lỗi xảy ra khi chấm phát âm.");
      } else {
        setResult(data);
      }
    } catch {
      setError("Không kết nối được tới server. Thử lại sau.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm text-muted-foreground">{exercise.instruction}</p>
      <div className="flex items-center gap-2">
        <p className="text-lg font-semibold text-foreground">{exercise.targetText}</p>
        <button
          type="button"
          onClick={playSample}
          aria-label="Nghe phát âm mẫu"
          title="Nghe phát âm mẫu"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-primary hover:bg-accent-soft"
        >
          🔊
        </button>
      </div>

      <div className="flex items-center gap-3">
        {!recording ? (
          <button
            type="button"
            onClick={startRecording}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-hover disabled:opacity-50"
          >
            ● Bắt đầu ghi âm
          </button>
        ) : (
          <button
            type="button"
            onClick={stopRecording}
            className="inline-flex items-center gap-2 rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
          >
            ■ Dừng ghi âm
          </button>
        )}
        {loading && <span className="text-sm text-muted-foreground">Đang chấm điểm...</span>}
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      {result && (
        <div className="flex flex-col gap-1.5 rounded-md border border-border bg-surface p-3">
          <div className="flex items-center gap-2">
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                result.score >= 80
                  ? "bg-success-soft text-success"
                  : result.score >= 50
                    ? "bg-amber-100 text-amber-700"
                    : "bg-red-100 text-red-700"
              }`}
            >
              {result.score}/100
            </span>
            <span className="text-xs text-muted-foreground">Bạn đã nói: "{result.transcript}"</span>
          </div>
          <p className="text-sm text-foreground">{result.feedback}</p>
        </div>
      )}
    </div>
  );
}
