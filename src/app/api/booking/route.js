import { NextResponse } from 'next/server';
import { validateBooking } from '@/lib/validation';
import { sendTelegramMessage } from '@/lib/sendTelegram';
import { sendEmailFallback } from '@/lib/sendEmail';
import { createCrmLead } from '@/lib/crm';

export async function POST(request) {
  try {
    const payload = await request.json();
    const validation = validateBooking(payload);
    if (!validation.ok) {
      return NextResponse.json({ ok: false, error: 'Заповніть обовʼязкові поля', missing: validation.missing }, { status: 400 });
    }

    const text = `Нова заявка WGT\nІмʼя: ${payload.name}\nТелефон: ${payload.phone}\nНапрямок: ${payload.destination}\nБюджет: ${payload.budget || '-'}\nДати: ${payload.dates || '-'}\nКоментар: ${payload.message || '-'}`;
    await Promise.allSettled([
      sendTelegramMessage(text),
      sendEmailFallback(payload),
      createCrmLead(payload)
    ]);

    return NextResponse.json({ ok: true, message: 'Заявку отримано' });
  } catch (error) {
    return NextResponse.json({ ok: false, error: 'Помилка сервера' }, { status: 500 });
  }
}
