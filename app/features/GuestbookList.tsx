// GuestbookList.tsx (No 'use client'!)
import {prisma} from '@/lib/prisma';
import GuestbookItem from './GuestbookItem';

export default async function GuestbookList() {
  // DB에서 데이터 가져오기
  const entries = await prisma.guestbookEntry.findMany({
    orderBy: {createdAt: 'desc'},
  });

  return (
    <div className='space-y-4'>
      {entries.map((entry) => (
        <GuestbookItem key={entry.id} entry={entry} />
      ))}
    </div>
  );
}
