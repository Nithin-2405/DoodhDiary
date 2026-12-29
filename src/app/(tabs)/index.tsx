import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/ui/screen';
import {
    colors,
    fontFamily,
    fontSize,
    lineHeight,
    spacing,
} from '@/theme';

export default function HomeScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.brand}>DoodhDiary</Text>

        <Text style={styles.title}>
          Today's delivery
        </Text>

        <Text style={styles.description}>
          Manage your everyday essentials.
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: spacing.xl,
  },

  brand: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.lg,
    color: colors.primary,
    marginBottom: spacing.xxl,
  },

  title: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.title,
    lineHeight: lineHeight.title,
    color: colors.text,
  },

  description: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: lineHeight.base,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
});