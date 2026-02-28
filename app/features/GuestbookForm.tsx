'use client';

import {addEntry} from './actions';

export default function GuestbookForm() {
  return (
    <form action={addEntry} className='flex flex-col gap-2 mb-8'>
      <input
        name='name'
        placeholder='이름'
        required
        className='border p-2 rounded'
      />
      <textarea
        name='message'
        placeholder='메시지'
        required
        className='border p-2 rounded'
      />
      <button
        type='submit'
        className='bg-blue-500 text-white p-2 rounded hover:bg-blue-600'
      >
        남기기
      </button>
    </form>
  );
}
