import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';

const isNative = Capacitor.isNativePlatform();

window.GPNotifications = {
  isNative,
  async requestPermission() {
    if (!isNative) return 'not-native';
    let permission = await LocalNotifications.checkPermissions();
    if (permission.display !== 'granted') {
      permission = await LocalNotifications.requestPermissions();
    }
    return permission.display;
  },
  async schedule(reminder, database) {
    if (!isNative) return;
    const permission = await this.requestPermission();
    if (permission !== 'granted') throw new Error('Permiso no concedido');

    const animal = database.animales.find(a => a.id === reminder.animalId);
    const title = reminder.title || 'Recordatorio ganadero';
    const body = [
      animal ? 'Animal: ' + animal.codigo : 'Recordatorio general',
      reminder.note || '',
      'Fecha: ' + reminder.date
    ].filter(Boolean).join(' · ');

    // Los recordatorios se programan a las 09:00 hora local.
    // Si la fecha/hora ya pasó, se programa para dentro de un minuto.
    let at = new Date(reminder.date + 'T09:00:00');
    if (at.getTime() <= Date.now()) at = new Date(Date.now() + 60 * 1000);

    const notificationId = Number(String(reminder.id).slice(-8)) || Math.floor(Date.now() % 100000000);
    await LocalNotifications.schedule({
      notifications: [{
        id: notificationId,
        title: 'GANADERO PRO: ' + title,
        body,
        schedule: { at },
        extra: { reminderId: reminder.id }
      }]
    });
    return notificationId;
  }
};
