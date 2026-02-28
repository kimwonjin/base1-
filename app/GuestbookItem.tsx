'use client'; // 클릭 이벤트를 쓰기 위한 필수 선언

import {deleteGuestbookEntry, updateGuestbookEntry} from './features/actions';

export default function GuestbookItem({entry}: {entry: any}) {
  const handleDelete = async () => {
    await deleteGuestbookEntry(entry.id);
    window.location.reload();
  };

  const handleUpdate = async () => {
    const newMessage = prompt('내용을 수정하세요:', entry.message);
    if (newMessage) {
      await updateGuestbookEntry(entry.id, newMessage);
      window.location.reload();
    }
  };

  return (
    <div className='flex justify-between items-center border-b pb-2'>
      <div>
        <p className='font-bold'>{entry.name}</p>
        <p>{entry.message}</p>
        <p className='text-xs text-gray-500'>
          {entry.createdAt.toLocaleString()}
        </p>
      </div>
      <div className='flex gap-2'>
        <button onClick={handleUpdate} className='text-blue-500 text-sm'>
          수정
        </button>
        <button onClick={handleDelete} className='text-red-500 text-sm'>
          삭제
        </button>
      </div>
    </div>
  );
}
