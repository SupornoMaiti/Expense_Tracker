/**
 * @vitest-environment jsdom
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { db } from '../db/db';
import { PersonBalanceSummary } from '../components/person/PersonBalanceSummary';
import type { Expense, Person, Settings } from '../domain/types';

const myId = 'me-reminder-test';
const friend: Person = {
  id: 'friend-reminder-test',
  name: 'Jordan',
  phone: '+14155552671',
  avatarColor: '#000',
  source: 'manual',
  isMe: false,
  createdAt: '',
  updatedAt: '',
  archivedAt: null,
  deletedAt: null,
};
const settings: Settings = {
  id: 'user_settings',
  defaultCurrency: 'USD',
  defaultCountryCode: '+1',
  whatsappTemplate: 'Hi {name}: {amount}',
  theme: 'system',
  lastBackupAt: null,
};
const expense: Expense = {
  id: 'expense-reminder-test',
  groupId: null,
  description: 'Lunch',
  amountMinor: 50000,
  currency: 'USD',
  date: '2026-01-01',
  categoryId: 'food',
  payers: [{ personId: myId, amountMinor: 50000 }],
  shares: [
    { personId: myId, amountMinor: 25000 },
    { personId: friend.id, amountMinor: 25000 },
  ],
  participantIds: [myId, friend.id],
  notes: '',
  splitType: 'equal',
  createdAt: '2026-01-01T10:00:00Z',
  updatedAt: '2026-01-01T10:00:00Z',
  deletedAt: null,
};

function renderBalanceSummary() {
  return render(
    <MemoryRouter>
      <PersonBalanceSummary
        person={friend}
        myId={myId}
        currency="USD"
        netBalance={25000}
        isOwed
        isOwing={false}
        totalTheyOweMeFromExpenses={25000}
        totalIOweThemFromExpenses={0}
        sharedExpenses={[expense]}
        sharedSettlements={[]}
        settings={settings}
      />
    </MemoryRouter>,
  );
}

describe('WhatsApp reminder confirmation', () => {
  beforeEach(async () => {
    await db.reminders.clear();
    vi.spyOn(window, 'open').mockImplementation(() => null);
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('logs a reminder only after explicit user confirmation', async () => {
    renderBalanceSummary();

    fireEvent.click(screen.getByRole('button', { name: /Remind/ }));

    expect(await screen.findByText('Did you send this reminder on WhatsApp?')).toBeTruthy();
    expect(await db.reminders.count()).toBe(0);

    fireEvent.click(screen.getByRole('button', { name: 'Yes, I sent it' }));
    await waitFor(async () => expect(await db.reminders.count()).toBe(1));
  });

  it('does not log a reminder when the user declines confirmation', async () => {
    renderBalanceSummary();

    fireEvent.click(screen.getByRole('button', { name: /Remind/ }));
    expect(await screen.findByText('Did you send this reminder on WhatsApp?')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    await waitFor(async () => expect(await db.reminders.count()).toBe(0));
  });
});
