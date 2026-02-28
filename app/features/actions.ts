'use server';

import {prisma} from '@/lib/prisma';
import {revalidatePath} from 'next/cache';

// import { prisma } from '@/lib/prisma'
// import { revalidatePath } from 'next/cache'

export async function addEntry(formData: FormData) {
  const name = formData.get('name') as string;
  const message = formData.get('message') as string;

  // DB에 데이터 저장
  await prisma.guestbookEntry.create({
    data: {
      name,
      message,
    },
  });

  // 데이터 추가 후 방명록 페이지를 새로고침해서 최신 내용 보여주기
  revalidatePath('/');
}
// 수정 (Update)
export async function updateGuestbookEntry(id: string, newMessage: string) {
  return await prisma.guestbookEntry.update({
    where: {id},
    data: {message: newMessage},
  });
}

// 삭제 (Delete)
export async function deleteGuestbookEntry(id: string) {
  return await prisma.guestbookEntry.delete({
    where: {id},
  });
}
