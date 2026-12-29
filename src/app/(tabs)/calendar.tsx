import { StyleSheet, Text } from 'react-native';

import { Screen } from '@/components/ui/screen';
import { colors, fontFamily, fontSize, spacing } from '@/theme';

export default function CalendarScreen() {
  return (
    <Screen>
      <Text style={styles.title}>Delivery calendar</Text>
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
});