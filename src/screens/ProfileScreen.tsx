import React from 'react';
import { ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../components';
import { useAuthStore } from '../store/authStore';
import { useThemeStore } from '../store/themeStore';
import { Colors, Spacing, Typography } from '../theme';

const ProfileScreen: React.FC = () => {
  const { colorScheme, toggleTheme } = useThemeStore();
  const { user, logout } = useAuthStore();
  const colors = Colors[colorScheme];

  const MenuItem = ({ icon, title, onPress }: any) => (
    <TouchableOpacity onPress={onPress}>
      <Card style={styles.menuItem}>
        <Text style={styles.menuIcon}>{icon}</Text>
        <Text style={[styles.menuText, { color: colors.text }]}>{title}</Text>
        <Text style={styles.arrow}>›</Text>
      </Card>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView>
        <View style={styles.header}>
          <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
            <Text style={styles.avatarText}>{user?.name?.charAt(0) || 'U'}</Text>
          </View>
          <Text style={[styles.name, { color: colors.text }]}>{user?.name}</Text>
          <Text style={[styles.email, { color: colors.textSecondary }]}>{user?.email}</Text>
        </View>

        <View style={styles.section}>
          <MenuItem icon="👤" title="Edit Profile" onPress={() => {}} />
          <MenuItem icon="📦" title="Order History" onPress={() => {}} />
          <MenuItem icon="❤️" title="Favorites" onPress={() => {}} />
          <MenuItem icon="📍" title="Addresses" onPress={() => {}} />
          <MenuItem icon="💳" title="Payment Methods" onPress={() => {}} />
        </View>

        <View style={styles.section}>
          <Card style={styles.menuItem}>
            <Text style={styles.menuIcon}>🌙</Text>
            <Text style={[styles.menuText, { color: colors.text }]}>Dark Mode</Text>
            <Switch value={colorScheme === 'dark'} onValueChange={toggleTheme} />
          </Card>
          <MenuItem icon="⚙️" title="Settings" onPress={() => {}} />
          <MenuItem icon="❓" title="Help & Support" onPress={() => {}} />
          <MenuItem icon="📄" title="Terms & Privacy" onPress={() => {}} />
        </View>

        <TouchableOpacity onPress={logout} style={styles.logoutButton}>
          <Text style={[styles.logoutText, { color: colors.error }]}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { alignItems: 'center', padding: Spacing.xl },
  avatar: { width: 80, height: 80, borderRadius: 40, justifyContent: 'center', alignItems: 'center', marginBottom: Spacing.md },
  avatarText: { fontSize: 32, color: '#FFF', fontWeight: 'bold' },
  name: { ...Typography.styles.h4, fontWeight: Typography.fontWeight.bold },
  email: { ...Typography.styles.body2, marginTop: Spacing.xs },
  section: { padding: Spacing.lg },
  menuItem: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.sm },
  menuIcon: { fontSize: 24, marginRight: Spacing.md },
  menuText: { ...Typography.styles.body1, flex: 1 },
  arrow: { fontSize: 24, color: '#999' },
  logoutButton: { padding: Spacing.lg, alignItems: 'center' },
  logoutText: { ...Typography.styles.h6, fontWeight: Typography.fontWeight.semiBold },
});

export default ProfileScreen;
