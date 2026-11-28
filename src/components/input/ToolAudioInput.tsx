import React, { useRef } from 'react';
import { Box, Typography } from '@mui/material';
import BaseFileInput from './BaseFileInput';
import { BaseFileInputProps } from './file-input-utils';

export const AUDIO_FORMATS = {
  // Lossy formats
  mp3: { codec: 'libmp3lame', bitrate: '192k', mimeType: 'audio/mpeg' },
  aac: { codec: 'aac', bitrate: '192k', mimeType: 'audio/aac' },
  ogg: { codec: 'libvorbis', bitrate: '192k', mimeType: 'audio/ogg' },

  // Lossless formats
  wav: { codec: 'pcm_s16le', bitrate: null, mimeType: 'audio/wav' },
  flac: { codec: 'flac', bitrate: null, mimeType: 'audio/flac' }
} as const;

export type AudioFormat = keyof typeof AUDIO_FORMATS;

interface AudioFileInputProps extends Omit<BaseFileInputProps, 'accept'> {
  accept?: string[];
}

const AUDIO_ACCEPT_TYPES = [
  'audio/*',
  ...Object.keys(AUDIO_FORMATS).map((format) => `.${format}`)
];

export default function ToolAudioInput({
  accept = AUDIO_ACCEPT_TYPES,
  ...props
}: AudioFileInputProps) {
  const audioRef = useRef<HTMLAudioElement>(null);

  return (
    <BaseFileInput {...props} type={'audio'} accept={accept}>
      {({ preview }) => (
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          {preview ? (
            <audio
              ref={audioRef}
              src={preview}
              style={{ maxWidth: '100%' }}
              controls
            />
          ) : (
            <Typography variant="body2" color="textSecondary">
              Drag & drop or import an audio file
            </Typography>
          )}
        </Box>
      )}
    </BaseFileInput>
  );
}
