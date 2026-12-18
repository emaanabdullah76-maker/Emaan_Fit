import React, { useEffect, useRef, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Camera, Film, Play, RefreshCw, Trash2, Upload, Video, X } from 'lucide-react';
import { db } from '../db/db';
import { isVideoMimeType, validateMediaFile } from '../utils/photoStorage';
import { useAppLanguage } from '../utils/useAppLanguage';

interface PhotoPreviewProps {
  photoId?: number;
  pendingFile?: File | null;
  alt: string;
  className?: string;
}

export const LocalPhotoThumbnail: React.FC<PhotoPreviewProps> = ({
  photoId,
  pendingFile,
  alt,
  className = 'w-12 h-12 rounded-xl object-cover'
}) => {
  const { t, dir } = useAppLanguage();
  const photoRecord = useLiveQuery(
    async () => (photoId ? await db.localPhotos.get(photoId) : undefined),
    [photoId]
  );

  const [objectUrl, setObjectUrl] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);

  const activeMimeType = pendingFile?.type || photoRecord?.mimeType || '';
  const isVideo = isVideoMimeType(activeMimeType);

  useEffect(() => {
    let url: string | null = null;
    if (pendingFile) {
      url = URL.createObjectURL(pendingFile);
      setObjectUrl(url);
    } else if (photoRecord?.blob) {
      url = URL.createObjectURL(photoRecord.blob);
      setObjectUrl(url);
    } else {
      setObjectUrl(null);
    }
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [pendingFile, photoRecord]);

  if (!objectUrl) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setExpanded(true)}
        className="relative shrink-0 overflow-hidden rounded-xl ring-1 ring-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 bg-slate-900"
        title={isVideo ? t.media.playVideo : t.media.viewPhoto}
      >
        {isVideo ? (
          <>
            <video
              src={objectUrl}
              muted
              playsInline
              preload="metadata"
              className={className}
            />
            <span className="absolute inset-0 bg-black/35 flex items-center justify-center">
              <Play className="w-4 h-4 text-white fill-white" />
            </span>
          </>
        ) : (
          <img src={objectUrl} alt={alt} className={className} />
        )}
      </button>

      {expanded && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={() => setExpanded(false)}
        >
          <div dir={dir} className="relative max-w-md w-full" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label={t.media.closePreview}
              className="absolute -top-3 -right-3 z-10 w-9 h-9 rounded-full bg-white text-slate-900 shadow-lg flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
            {isVideo ? (
              <video
                src={objectUrl}
                controls
                autoPlay
                playsInline
                className="w-full max-h-[80vh] rounded-2xl bg-black"
              />
            ) : (
              <img
                src={objectUrl}
                alt={alt}
                className="w-full max-h-[80vh] object-contain rounded-2xl bg-black"
              />
            )}
          </div>
        </div>
      )}
    </>
  );
};

interface PhotoUploadControlProps {
  photoId?: number;
  pendingFile?: File | null;
  onSelectFile: (file: File) => void;
  onRemovePhoto: () => void;
  label?: string;
  allowVideo?: boolean;
}

export const PhotoUploadControl: React.FC<PhotoUploadControlProps> = ({
  photoId,
  pendingFile,
  onSelectFile,
  onRemovePhoto,
  label,
  allowVideo = false
}) => {
  const { t, dir } = useAppLanguage();
  const resolvedLabel = label || t.active.mediaLabel;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoPreviewRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<BlobPart[]>([]);

  const [error, setError] = useState<string | null>(null);
  const [cameraModalOpen, setCameraModalOpen] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [cameraStarting, setCameraStarting] = useState(false);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [captureMode, setCaptureMode] = useState<'photo' | 'video'>('photo');
  const [isRecordingVideo, setIsRecordingVideo] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);

  const stopCameraStream = () => {
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      try {
        recorderRef.current.stop();
      } catch {
        // Ignore recorder stop errors
      }
    }
    recorderRef.current = null;
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsRecordingVideo(false);
    setRecordingSeconds(0);
  };

  useEffect(() => {
    if (!cameraModalOpen) {
      stopCameraStream();
      return;
    }

    let cancelled = false;

    async function startStream() {
      stopCameraStream();
      setCameraStarting(true);
      setCameraError(null);

      if (
        typeof navigator === 'undefined' ||
        !navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia
      ) {
        setCameraStarting(false);
        setCameraError(t.media.cameraUnavailable);
        return;
      }

      try {
        let stream: MediaStream;
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode },
            audio: false
          });
        } catch {
          // Fallback to default available camera if facingMode constraint isn't supported
          stream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: false
          });
        }

        if (cancelled) {
          stream.getTracks().forEach((tr) => tr.stop());
          return;
        }

        streamRef.current = stream;
        if (videoPreviewRef.current) {
          videoPreviewRef.current.srcObject = stream;
          await videoPreviewRef.current.play().catch(() => {});
        }
      } catch {
        if (!cancelled) {
          setCameraError(t.media.cameraPermissionErr);
        }
      } finally {
        if (!cancelled) {
          setCameraStarting(false);
        }
      }
    }

    startStream();

    return () => {
      cancelled = true;
      stopCameraStream();
    };
  }, [cameraModalOpen, facingMode]);

  useEffect(() => {
    if (!isRecordingVideo) return;
    const id = window.setInterval(() => {
      setRecordingSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [isRecordingVideo]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const check = validateMediaFile(file, { allowVideo });
    if (!check.valid) {
      setError(t.media.unsupportedFile);
      return;
    }
    setError(null);
    onSelectFile(file);
  };

  const handleCapturePhoto = () => {
    const videoEl = videoPreviewRef.current;
    if (!videoEl || videoEl.videoWidth === 0 || videoEl.videoHeight === 0) {
      setCameraError(t.media.streamNotReady);
      return;
    }

    const canvas = document.createElement('canvas');
    canvas.width = videoEl.videoWidth;
    canvas.height = videoEl.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(videoEl, 0, 0, canvas.width, canvas.height);
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          setCameraError(t.media.captureFailed);
          return;
        }
        const file = new File([blob], `camera-photo-${Date.now()}.jpg`, {
          type: 'image/jpeg'
        });
        setError(null);
        setCameraModalOpen(false);
        onSelectFile(file);
      },
      'image/jpeg',
      0.92
    );
  };

  const handleToggleVideoRecording = () => {
    if (isRecordingVideo && recorderRef.current) {
      recorderRef.current.stop();
      return;
    }

    const stream = streamRef.current;
    if (!stream || typeof MediaRecorder === 'undefined') {
      setCameraError(t.media.videoNotSupported);
      return;
    }

    recordedChunksRef.current = [];
    const preferredTypes = ['video/webm;codecs=vp8', 'video/webm', 'video/mp4'];
    const supportedType = preferredTypes.find((t) => MediaRecorder.isTypeSupported(t));
    const recorder = supportedType
      ? new MediaRecorder(stream, { mimeType: supportedType })
      : new MediaRecorder(stream);

    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) {
        recordedChunksRef.current.push(ev.data);
      }
    };

    recorder.onstop = () => {
      const mimeType = recorder.mimeType || 'video/webm';
      const blob = new Blob(recordedChunksRef.current, { type: mimeType });
      const ext = mimeType.includes('mp4') ? 'mp4' : 'webm';
      const file = new File([blob], `camera-video-${Date.now()}.${ext}`, { type: mimeType });
      setIsRecordingVideo(false);
      setCameraModalOpen(false);
      const check = validateMediaFile(file, { allowVideo: true });
      if (!check.valid) {
        setError(t.media.videoTooLarge);
        return;
      }
      setError(null);
      onSelectFile(file);
    };

    recorderRef.current = recorder;
    setRecordingSeconds(0);
    setIsRecordingVideo(true);
    recorder.start();
  };

  const hasMedia = Boolean(photoId || pendingFile);

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-2 flex-wrap">
        {(photoId || pendingFile) && (
          <LocalPhotoThumbnail
            photoId={photoId}
            pendingFile={pendingFile}
            alt={resolvedLabel}
            className="w-11 h-11 rounded-xl object-cover"
          />
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept={allowVideo ? 'image/*,video/*' : 'image/*'}
          onChange={handleFileChange}
          className="hidden"
        />

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="h-8 px-2.5 rounded-xl bg-slate-100 text-slate-800 hover:bg-slate-200 inline-flex items-center gap-1.5 text-xs font-semibold transition-colors"
        >
          {allowVideo ? <Film className="w-3.5 h-3.5" /> : <Upload className="w-3.5 h-3.5" />}
          <span>{hasMedia ? t.media.replace : allowVideo ? t.media.uploadPhotoVideo : t.media.upload}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setError(null);
            setCaptureMode('photo');
            setCameraModalOpen(true);
          }}
          className="h-8 px-2.5 rounded-xl bg-slate-100 text-slate-800 hover:bg-slate-200 inline-flex items-center gap-1.5 text-xs font-semibold transition-colors"
        >
          <Camera className="w-3.5 h-3.5" />
          <span>{t.media.camera}</span>
        </button>

        {hasMedia && (
          <button
            type="button"
            onClick={() => {
              setError(null);
              onRemovePhoto();
            }}
            aria-label={t.media.removeMedia}
            className="h-8 px-2 rounded-xl bg-red-50 text-red-700 hover:bg-red-100 inline-flex items-center justify-center transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
      {error && <p className="text-xs text-red-600">{error}</p>}

      {/* Direct Live Camera Capture Modal (Never opens File Manager) */}
      {cameraModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4">
          <div dir={dir} className="w-full max-w-md bg-slate-950 rounded-3xl overflow-hidden ring-1 ring-white/15 flex flex-col">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Camera className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-semibold text-white">{t.media.camera}</span>
                {isRecordingVideo && (
                  <span className="text-xs font-mono text-red-400 tabular-nums">
                    REC {Math.floor(recordingSeconds / 60)}:
                    {String(recordingSeconds % 60).padStart(2, '0')}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5">
                {!isRecordingVideo && (
                  <button
                    type="button"
                    onClick={() =>
                      setFacingMode((m) => (m === 'environment' ? 'user' : 'environment'))
                    }
                    aria-label={t.media.flipCamera}
                    className="h-8 px-2.5 rounded-lg bg-white/10 text-white text-xs font-medium inline-flex items-center gap-1 hover:bg-white/20"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{t.media.flip}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setCameraModalOpen(false)}
                  aria-label={t.media.closeCamera}
                  className="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="relative aspect-[3/4] max-h-[60vh] bg-black flex items-center justify-center overflow-hidden">
              {cameraError ? (
                <div className="p-6 text-center flex flex-col items-center gap-3">
                  <p className="text-xs text-red-300 leading-relaxed">{cameraError}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setFacingMode((m) => m);
                      setCameraError(null);
                      setCameraModalOpen(false);
                      window.setTimeout(() => setCameraModalOpen(true), 50);
                    }}
                    className="h-9 px-4 rounded-xl bg-white text-slate-900 text-xs font-semibold"
                  >
                    {t.media.retryCamera}
                  </button>
                </div>
              ) : (
                <>
                  <video
                    ref={videoPreviewRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                  />
                  {cameraStarting && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-xs text-white">
                      {t.media.startingCamera}
                    </div>
                  )}
                </>
              )}
            </div>

            {!cameraError && (
              <div className="p-4 flex flex-col gap-3 bg-slate-950">
                {allowVideo && (
                  <div className="grid grid-cols-2 gap-1.5 bg-white/10 p-1 rounded-xl">
                    <button
                      type="button"
                      disabled={isRecordingVideo}
                      onClick={() => setCaptureMode('photo')}
                      className={`h-8 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors ${
                        captureMode === 'photo'
                          ? 'bg-white text-slate-900'
                          : 'text-white/80 hover:text-white'
                      }`}
                    >
                      <Camera className="w-3.5 h-3.5" />
                      <span>{t.media.photoMode}</span>
                    </button>
                    <button
                      type="button"
                      disabled={isRecordingVideo}
                      onClick={() => setCaptureMode('video')}
                      className={`h-8 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors ${
                        captureMode === 'video'
                          ? 'bg-white text-slate-900'
                          : 'text-white/80 hover:text-white'
                      }`}
                    >
                      <Video className="w-3.5 h-3.5" />
                      <span>{t.media.videoMode}</span>
                    </button>
                  </div>
                )}

                {captureMode === 'photo' ? (
                  <button
                    type="button"
                    disabled={cameraStarting}
                    onClick={handleCapturePhoto}
                    className="h-11 w-full rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-500 transition-colors disabled:opacity-50"
                  >
                    {t.media.takePhoto}
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={cameraStarting}
                    onClick={handleToggleVideoRecording}
                    className={`h-11 w-full rounded-xl text-white text-sm font-semibold transition-colors disabled:opacity-50 ${
                      isRecordingVideo
                        ? 'bg-red-600 hover:bg-red-500'
                        : 'bg-emerald-600 hover:bg-emerald-500'
                    }`}
                  >
                    {isRecordingVideo ? t.media.stopAndSaveVideo : t.media.startRecording}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
