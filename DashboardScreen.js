import React from 'react';
import { View, ScrollView, Text } from 'react-native';
import { Card } from 'react-native-paper';
import { styles } from '../styles/styles';
import { invoices } from '../data/mockData';

export default function DashboardScreen() {
  // حساب الإحصائيات
  const totalInvoices = invoices.length;
  const paidInvoices = invoices.filter(inv => inv.status === 'مدفوعة').length;
  const totalRevenue = invoices
    .filter(inv => inv.status === 'مدفوعة')
    .reduce((sum, inv) => sum + inv.amount, 0);
  const pendingRevenue = invoices
    .filter(inv => inv.status === 'غير مدفوعة')
    .reduce((sum, inv) => sum + inv.amount, 0);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>لوحة التحكم والإحصائيات</Text>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-around' }}>
        <Card style={styles.statsCard}>
          <Card.Content>
            <Text style={styles.statsValue}>{totalInvoices}</Text>
            <Text style={styles.statsLabel}>إجمالي الفواتير</Text>
          </Card.Content>
        </Card>

        <Card style={styles.statsCard}>
          <Card.Content>
            <Text style={styles.statsValue}>{paidInvoices}</Text>
            <Text style={styles.statsLabel}>فواتير مدفوعة</Text>
          </Card.Content>
        </Card>

        <Card style={styles.statsCard}>
          <Card.Content>
            <Text style={styles.statsValue}>{totalRevenue} د.م</Text>
            <Text style={styles.statsLabel}>إجمالي الأرباح</Text>
          </Card.Content>
        </Card>

        <Card style={styles.statsCard}>
          <Card.Content>
            <Text style={styles.statsValue}>{pendingRevenue} د.م</Text>
            <Text style={styles.statsLabel}>أرباح معلقة</Text>
          </Card.Content>
        </Card>
      </View>

      <Card style={[styles.card, { marginTop: 20 }]}>
        <Card.Content>
          <Text variant="titleLarge" style={{ textAlign: 'center', marginBottom: 16 }}>
            ملخص الأداء الشهري
          </Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 8 }}>
            <Text>إجمالي الفواتير:</Text>
            <Text style={{ fontWeight: 'bold' }}>{totalInvoices}</Text>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 8 }}>
            <Text>نسبة التحصيل:</Text>
            <Text style={{ fontWeight: 'bold' }}>
              {totalInvoices > 0 ? Math.round((paidInvoices / totalInvoices) * 100) : 0}%
            </Text>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 8 }}>
            <Text>متوسط قيمة الفاتورة:</Text>
            <Text style={{ fontWeight: 'bold' }}>
              {totalInvoices > 0 ? Math.round(totalRevenue / paidInvoices) : 0} د.م
            </Text>
          </View>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}