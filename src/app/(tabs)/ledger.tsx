import { StyleSheet, Text } from 'react-native';

import { Screen } from '@/components/ui/screen';
import { colors, fontFamily, fontSize, spacing } from '@/theme';

export default function TabScreen() {
  return (
    <Screen>
      <Text style={styles.title}>Monthly TAB</Text>
      <Text style={styles.description}>
        Track your expenses, bills and payments.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.title,
    color: colors.text,
    marginTop: spacing.xl,
  },

  description: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
});