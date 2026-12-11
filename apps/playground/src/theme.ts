import { createTheme } from '@tact-ui/react';

export const theme = createTheme({
  colors: { primary: '#6366f1' },
  radius: { md: 8 },
  components: { Button: { styleOverrides: { root: { fontWeight: 600 } } } },
});
