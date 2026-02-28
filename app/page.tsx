import GuestbookForm from './features/GuestbookForm';
import GuestbookList from './features/GuestbookList';

export default async function GuestbookPage() {
  // 1. DB에서 방명록 글을 최신순으로 가져오기

  return (
    <main className='p-8 max-w-2xl mx-auto'>
      <h1 className='text-2xl font-bold mb-4'>방명록</h1>

      {/* 2. 글쓰기 폼 */}
      <GuestbookForm />
      {/* 3. 리스트 보여주기 */}
      <GuestbookList />
    </main>
  );
}
