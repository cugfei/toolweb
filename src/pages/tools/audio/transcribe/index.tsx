import { Box, Button, Grid, Stack, Typography } from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import StopRoundedIcon from '@mui/icons-material/StopRounded';
import BaseFileInput from '@components/input/BaseFileInput';
import ToolTextResult from '@components/result/ToolTextResult';
import SelectWithDesc from '@components/options/SelectWithDesc';
import CheckboxWithDesc from '@components/options/CheckboxWithDesc';
import {
  createTranscriber,
  decodeToMono16k,
  formatTranscript
} from './service';
import {
  InitialValuesType,
  TranscribeResultPayload,
  WorkerStatus
} from './types';

const initialValues: InitialValuesType = {
  language: 'zh',
  timestamps: false
};

export default function Transcribe() {
  const [file, setFile] = useState<File | null>(null);
  const [options, setOptions] = useState<InitialValuesType>(initialValues);
  const [status, setStatus] = useState<WorkerStatus>({ stage: 'idle' });
  const [result, setResult] = useState<TranscribeResultPayload | null>(null);
  const [output, setOutput] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [busy, setBusy] = useState(false);

  const workerRef = useRef<Worker | null>(null);
  const runIdRef = useRef(0);
  const optionsRef = useRef(options);
  optionsRef.current = options;

  // 组件卸载时终止 Worker，释放模型与 WASM 内存
  useEffect(() => {
    return () => {
      workerRef.current?.terminate();
      workerRef.current = null;
    };
  }, []);

  // 已有转写结果时，切换时间戳/语言展示即时生效，无需重新转写
  useEffect(() => {
    if (result) {
      setOutput(formatTranscript(result, options).text);
    }
  }, [result, options]);

  const updateOption = <K extends keyof InitialValuesType>(
    key: K,
    value: InitialValuesType[K]
  ) => setOptions((prev) => ({ ...prev, [key]: value }));

  const terminateWorker = () => {
    runIdRef.current += 1;
    if (workerRef.current) {
      workerRef.current.terminate();
      workerRef.current = null;
    }
    setBusy(false);
    setStatus({ stage: 'idle' });
  };

  const ensureWorker = () => {
    if (workerRef.current) return workerRef.current;
    const worker = createTranscriber();
    worker.onmessage = (event: MessageEvent) => {
      const msg = event.data;
      if (typeof msg.runId === 'number' && msg.runId !== runIdRef.current) {
        return;
      }
      if (msg.type === 'status') {
        setStatus({
          stage: msg.stage,
          progress: msg.progress,
          detail: msg.detail
        });
      } else if (msg.type === 'result') {
        const payload: TranscribeResultPayload = {
          text: msg.text,
          chunks: msg.chunks
        };
        setResult(payload);
        setOutput(formatTranscript(payload, optionsRef.current).text);
        setBusy(false);
      } else if (msg.type === 'error') {
        setError(msg.message || '转写过程发生未知错误');
        setStatus({ stage: 'idle' });
        setBusy(false);
      }
    };
    worker.onerror = (event: ErrorEvent) => {
      setError(event.message || '本地转写引擎异常退出，请刷新后重试');
      setStatus({ stage: 'idle' });
      setBusy(false);
      worker.terminate();
      workerRef.current = null;
    };
    worker.onmessageerror = () => {
      setError('主线程与转写引擎通信失败');
      setStatus({ stage: 'idle' });
      setBusy(false);
    };
    workerRef.current = worker;
    return worker;
  };

  const handleStart = async () => {
    if (!file || busy) return;
    const runId = ++runIdRef.current;
    setBusy(true);
    setError('');
    setResult(null);
    setOutput('');
    setStatus({ stage: 'loading-model', progress: 0 });

    try {
      const { audio, duration } = await decodeToMono16k(file);
      if (runId !== runIdRef.current) return;
      const worker = ensureWorker();
      worker.postMessage(
        {
          type: 'transcribe',
          runId,
          audio,
          options,
          duration
        },
        [audio.buffer]
      );
    } catch (err) {
      if (runId !== runIdRef.current) return;
      setError(
        err instanceof Error
          ? `音频解码失败（${err.message}），请确认文件未损坏且为浏览器支持的音频格式`
          : '音频解码失败，请更换 mp3 / m4a / wav 格式重试'
      );
      setStatus({ stage: 'idle' });
      setBusy(false);
    }
  };

  const statusText = (() => {
    switch (status.stage) {
      case 'loading-model':
        return `正在加载本地语音模型（约 40MB，仅首次需要下载，之后浏览器缓存秒加载）${
          status.progress ? ` ${status.progress}%` : ''
        }`;
      case 'model-ready':
        return '模型就绪，正在开始转写…';
      case 'transcribing':
        return `正在转写${
          status.progress ? ` ${status.progress}%` : '…'
        }，长录音请耐心等待`;
      default:
        return '';
    }
  })();

  return (
    <Box>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <BaseFileInput
            type="audio"
            value={file}
            onChange={(f) => {
              if (busy) {
                terminateWorker();
              }
              setFile(f);
              setResult(null);
              setOutput('');
              setError('');
              setStatus({ stage: 'idle' });
            }}
            accept={[
              'audio/*',
              '.m4a',
              '.mp3',
              '.wav',
              '.aac',
              '.ogg',
              '.webm'
            ]}
            title="输入采访录音"
          >
            {({ preview }) => (
              <audio controls src={preview} style={{ width: '92%' }} />
            )}
          </BaseFileInput>

          <Box mt={2.5}>
            <SelectWithDesc
              selected={options.language}
              onChange={(val) => updateOption('language', val)}
              description="录音语言；中文采访建议选“中文”，比自动检测更稳"
              options={[
                { value: 'zh', label: '中文' },
                { value: 'en', label: 'English' },
                { value: 'auto', label: '自动检测' }
              ]}
            />
            <CheckboxWithDesc
              checked={options.timestamps}
              onChange={(val) => updateOption('timestamps', val)}
              description="在每段文本前附上 [分:秒 → 分:秒] 时间戳，方便回听定位（转写完成后也可随时切换）"
              title="输出时间戳"
            />
            <Stack direction="row" spacing={1.5} sx={{ mt: 1.5 }}>
              <Button
                variant="contained"
                onClick={handleStart}
                disabled={!file || busy}
                startIcon={<PlayArrowRoundedIcon />}
              >
                开始转写
              </Button>
              {busy && (
                <Button
                  variant="outlined"
                  color="error"
                  onClick={terminateWorker}
                  startIcon={<StopRoundedIcon />}
                >
                  停止转写
                </Button>
              )}
            </Stack>
            {statusText && (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 1.5 }}
              >
                {statusText}
              </Typography>
            )}
            {error && (
              <Typography variant="body2" color="error" sx={{ mt: 1 }}>
                转写失败：{error}
              </Typography>
            )}
          </Box>
        </Grid>
        <Grid item xs={12} md={6}>
          <ToolTextResult
            title="转写文本"
            value={output}
            loading={busy && !output}
          />
        </Grid>
      </Grid>
    </Box>
  );
}
