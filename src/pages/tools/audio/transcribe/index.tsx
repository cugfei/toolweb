import { Box, Button, Grid, Typography } from '@mui/material';
import { useRef, useState } from 'react';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import BaseFileInput from '@components/input/BaseFileInput';
import ToolTextResult from '@components/result/ToolTextResult';
import SelectWithDesc from '@components/options/SelectWithDesc';
import CheckboxWithDesc from '@components/options/CheckboxWithDesc';
import { ToolComponentProps } from '@tools/defineTool';
import {
  createTranscriber,
  decodeToMono16k,
  formatTranscript,
  getAudioDuration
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

export default function Transcribe({ title }: ToolComponentProps) {
  const [file, setFile] = useState<File | null>(null);
  const [options, setOptions] = useState<InitialValuesType>(initialValues);
  const [status, setStatus] = useState<WorkerStatus>({ stage: 'idle' });
  const [result, setResult] = useState<TranscribeResultPayload | null>(null);
  const [output, setOutput] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [busy, setBusy] = useState(false);
  const workerRef = useRef<Worker | null>(null);
  // 用于 worker 回调里拿到最新选项
  const optionsRef = useRef(options);
  optionsRef.current = options;

  const updateOption = <K extends keyof InitialValuesType>(
    key: K,
    value: InitialValuesType[K]
  ) => setOptions((prev) => ({ ...prev, [key]: value }));

  const handleStart = async () => {
    if (!file || busy) return;
    setBusy(true);
    setError('');
    setResult(null);
    setOutput('');
    setStatus({ stage: 'loading-model', progress: 0 });

    if (!workerRef.current) {
      workerRef.current = createTranscriber();
      workerRef.current.onmessage = (event: MessageEvent) => {
        const msg = event.data;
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
          setError(msg.message);
          setBusy(false);
        }
      };
    }
    workerRef.current.postMessage({
      type: 'transcribe',
      audio: await decodeToMono16k(file),
      options,
      duration: await getAudioDuration(file)
    });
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
              description="在每段文本前附上 [分:秒 → 分:秒] 时间戳，方便回听定位"
              title="输出时间戳"
            />
            <Button
              variant="contained"
              onClick={handleStart}
              disabled={!file || busy}
              startIcon={<PlayArrowRoundedIcon />}
              sx={{ mt: 1.5 }}
            >
              开始转写
            </Button>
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
