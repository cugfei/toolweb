import { Box, Button, Typography } from '@mui/material';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import { ToolComponentProps } from '@tools/defineTool';

export default function MdEditor({ title }: ToolComponentProps) {
  return (
    <Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        内置 Markdown 公众号排版编辑器（基于开源项目 doocs/md，全部本地运行）。
        左侧写
        Markdown，右侧实时预览公众号样式；主题、代码高亮可在编辑器上方工具栏切换。
        排版完成后点击编辑器里的「复制」，直接到微信公众号后台粘贴即可，样式完整保留。
      </Typography>
      <Box
        sx={{
          borderRadius: 2,
          overflow: 'hidden',
          border: 1,
          borderColor: 'divider',
          bgcolor: 'background.paper',
          mb: 1.5
        }}
      >
        <iframe
          src="/md-editor/index.html"
          title={title}
          style={{
            width: '100%',
            height: 760,
            border: 'none',
            display: 'block'
          }}
        />
      </Box>
      <Button
        variant="outlined"
        size="small"
        startIcon={<OpenInNewRoundedIcon />}
        onClick={() => window.open('/md-editor/index.html', '_blank')}
      >
        在新窗口打开（更宽的编辑区）
      </Button>
    </Box>
  );
}
