import React, { useState, useEffect } from 'react';
import { Box, Text, useInput } from 'ink';

interface LoginProps {
  onSubmit: (apiKey: string, baseUrl: string) => void;
  onCancel: () => void;
}

export default function Login({ onSubmit, onCancel }: LoginProps) {
  const [apiKey, setApiKey] = useState('');
  const [baseUrl, setBaseUrl] = useState('');
  const [focus, setFocus] = useState<'apiKey' | 'baseUrl'>('apiKey');

  useInput((input, key) => {
    if (key.tab) {
      setFocus(focus === 'apiKey' ? 'baseUrl' : 'apiKey');
      return;
    }

    if (key.return) {
      if (apiKey.trim() && baseUrl.trim()) {
        onSubmit(apiKey.trim(), baseUrl.trim());
      }
      return;
    }

    if (key.escape) {
      onCancel();
      return;
    }

    if (key.backspace || key.delete) {
      if (focus === 'apiKey') {
        setApiKey(prev => prev.slice(0, -1));
      } else {
        setBaseUrl(prev => prev.slice(0, -1));
      }
      return;
    }

    if (key.ctrl && input === 'c') {
      onCancel();
      return;
    }

    // Regular character input
    if (input && !key.meta && !key.ctrl) {
      if (focus === 'apiKey') {
        setApiKey(prev => prev + input);
      } else {
        setBaseUrl(prev => prev + input);
      }
    }
  });

  return (
    <Box flexDirection="column" marginBottom={1}>
      <Box marginBottom={1}>
        <Text color="cyan" bold>Login with Groq API Key</Text>
      </Box>
      
      <Box marginBottom={1}>
        <Text color="gray">
          Enter your Groq API key to continue. You can get one from <Text underline>https://console.groq.com/keys</Text>
        </Text>
      </Box>
      <Box>
        <Text color="cyan">API Key: </Text>
        <Text>
          {'*'.repeat(Math.min(apiKey.length, 20))}
          {apiKey.length > 20 && '...'}
        </Text>
        <Text backgroundColor={focus === 'apiKey' ? 'cyan' : undefined} color={focus === 'apiKey' ? 'cyan' : undefined}>▌</Text>
      </Box>

      <Box>
        <Text color="cyan">Base URL: </Text>
        <Text>
          {baseUrl}
        </Text>
        <Text backgroundColor={focus === 'baseUrl' ? 'cyan' : undefined} color={focus === 'baseUrl' ? 'cyan' : undefined}>▌</Text>
      </Box>

      <Box marginTop={1}>
        <Text color="gray">(Nhấn TAB để chuyển giữa API Key và Base URL, Enter để xác nhận, Esc để hủy)</Text>
      </Box>
    </Box>
  );
}